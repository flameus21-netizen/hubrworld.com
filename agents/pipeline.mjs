#!/usr/bin/env node
// agents/pipeline.mjs
// 🤖 CreatorHub 마스터 AI 에이전트 파이프라인
// 실행: node agents/pipeline.mjs [command]
//
// Commands:
//   node agents/pipeline.mjs payment   → 결제 완료 이벤트 처리
//   node agents/pipeline.mjs product   → AI 상품 설명 자동 생성
//   node agents/pipeline.mjs support   → 고객 문의 AI 자동응답
//   node agents/pipeline.mjs deploy    → 배포 자동화
//   node agents/pipeline.mjs all       → 전체 파이프라인 테스트

import Anthropic from '@anthropic-ai/sdk'
import { Client as NotionClient } from '@notionhq/client'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'
import { nanoid } from 'nanoid'
import { execSync } from 'child_process'

// ── 환경변수 로드 ──────────────────────────────────────────
import { config } from 'dotenv'
config({ path: '.env.local' })

const {
  NEXT_PUBLIC_SUPABASE_URL: SUPA_URL,
  SUPABASE_SERVICE_ROLE_KEY: SUPA_KEY,
  ANTHROPIC_API_KEY,
  NOTION_API_KEY,
  NOTION_ORDERS_DB_ID,
  RESEND_API_KEY,
  RESEND_FROM_EMAIL,
  NEXT_PUBLIC_APP_URL: APP_URL,
  NEXT_PUBLIC_APP_NAME: APP_NAME = 'CreatorHub',
} = process.env

// ── 클라이언트 초기화 ──────────────────────────────────────
const anthropic = ANTHROPIC_API_KEY ? new Anthropic({ apiKey: ANTHROPIC_API_KEY }) : null
const notion    = NOTION_API_KEY    ? new NotionClient({ auth: NOTION_API_KEY })   : null
const resend    = RESEND_API_KEY    ? new Resend(RESEND_API_KEY)                   : null
const supabase  = SUPA_URL && SUPA_KEY
  ? createClient(SUPA_URL, SUPA_KEY)
  : null

// ── 로그 유틸 ──────────────────────────────────────────────
const ts  = () => new Date().toISOString().slice(11,19)
const log = (agent, msg, data = '') =>
  console.log(`\x1b[90m[${ts()}]\x1b[0m \x1b[36m[${agent}]\x1b[0m ${msg}`, data ? JSON.stringify(data, null, 2) : '')

// ════════════════════════════════════════════════════════════
// AGENT 1: 결제 파이프라인 에이전트
// 결제완료 → 토큰 생성 → 이메일 → Notion → 슬랙
// ════════════════════════════════════════════════════════════
export async function runPaymentPipeline(orderId) {
  log('PaymentAgent', `파이프라인 시작: ${orderId}`)

  // ① 주문 조회
  const { data: order, error } = await supabase
    .from('orders')
    .select('*, products(title, file_path, file_name), profiles(display_name, username)')
    .eq('id', orderId)
    .single()

  if (error || !order) throw new Error(`주문 없음: ${orderId}`)
  if (order.status !== 'paid') throw new Error(`결제 미완료 상태: ${order.status}`)

  log('PaymentAgent', '주문 조회 완료', { product: order.products?.title, buyer: order.buyer_email })

  const steps = []

  // ② 다운로드 토큰 생성 (아직 없으면)
  if (!order.download_token) {
    const token    = nanoid(32)
    const expires  = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString()
    await supabase.from('orders').update({ download_token: token, download_expires_at: expires }).eq('id', orderId)
    order.download_token      = token
    order.download_expires_at = expires
    steps.push('✅ 다운로드 토큰 생성')
    log('PaymentAgent', '토큰 생성', { token: token.slice(0, 8) + '...' })
  } else {
    steps.push('⏭ 토큰 이미 존재')
  }

  // ③ 이메일 발송
  if (!order.email_sent_at && resend) {
    const downloadUrl = `${APP_URL}/download/${order.download_token}`
    const expires = new Date(order.download_expires_at).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })
    const product = order.products
    const creator = order.profiles

    const { error: emailErr } = await resend.emails.send({
      from:    `${creator?.display_name || APP_NAME} <${RESEND_FROM_EMAIL}>`,
      to:      order.buyer_email,
      subject: `✅ 구매 완료: ${product?.title || '상품'}`,
      html: buildPurchaseEmailHtml({
        buyerName:    order.buyer_name || '고객',
        productTitle: product?.title || '상품',
        amountKrw:    order.amount_krw,
        downloadUrl,
        expiresAt:    expires,
        creatorName:  creator?.display_name || APP_NAME,
      }),
    })

    if (!emailErr) {
      await supabase.from('orders').update({ email_sent_at: new Date().toISOString() }).eq('id', orderId)
      steps.push('✅ 이메일 발송')
      log('PaymentAgent', '이메일 발송 완료', { to: order.buyer_email })
    } else {
      steps.push(`❌ 이메일 실패: ${emailErr.message}`)
      log('PaymentAgent', '이메일 오류', emailErr)
    }
  } else {
    steps.push(order.email_sent_at ? '⏭ 이메일 이미 발송' : '⚠️ Resend 미설정')
  }

  // ④ Notion 동기화
  if (notion && NOTION_ORDERS_DB_ID && !order.metadata?.notion_synced) {
    try {
      await notion.pages.create({
        parent: { database_id: NOTION_ORDERS_DB_ID },
        properties: {
          '주문 ID':   { title:     [{ text: { content: order.id } }] },
          '상품명':    { rich_text: [{ text: { content: order.products?.title || '' } }] },
          '구매자':    { rich_text: [{ text: { content: order.buyer_name || '익명' } }] },
          '이메일':    { email: order.buyer_email },
          '결제 금액': { number: order.amount_krw },
          '통화':      { select: { name: order.currency || 'KRW' } },
          '결제 수단': { select: { name: formatMethod(order.payment_method) } },
          '상태':      { status: { name: '결제완료' } },
          '주문 일시': { date: { start: order.created_at } },
        },
      })
      await supabase.from('orders')
        .update({ metadata: { ...order.metadata, notion_synced: true, notion_synced_at: new Date().toISOString() } })
        .eq('id', orderId)
      steps.push('✅ Notion 기록')
      log('PaymentAgent', 'Notion 동기화 완료')
    } catch (e) {
      steps.push(`❌ Notion 실패: ${e.message}`)
      log('PaymentAgent', 'Notion 오류', { error: e.message })
    }
  } else {
    steps.push(order.metadata?.notion_synced ? '⏭ Notion 이미 기록' : '⚠️ Notion 미설정')
  }

  log('PaymentAgent', `파이프라인 완료`, { orderId, steps })
  return { success: true, steps }
}

// ════════════════════════════════════════════════════════════
// AGENT 2: AI 상품 등록 에이전트
// 상품 기본 정보 입력 → Claude가 설명/태그/추천가격 생성 → DB 저장
// ════════════════════════════════════════════════════════════
export async function runProductAgent({
  creatorId, title, productType, priceKrw, fileInfo, rawNotes
}) {
  log('ProductAgent', `상품 생성 시작: ${title}`)
  if (!anthropic) throw new Error('ANTHROPIC_API_KEY 미설정')

  // Claude에게 상품 정보 생성 요청
  const prompt = `
당신은 디지털 상품 마케팅 전문가입니다.
크리에이터가 아래 정보로 디지털 상품을 등록하려 합니다.

상품명: ${title}
유형: ${productType}
원화 가격: ₩${priceKrw?.toLocaleString() || '미정'}
파일 정보: ${fileInfo || '없음'}
작성 메모: ${rawNotes || '없음'}

다음을 JSON으로만 반환하세요 (다른 텍스트 없이):
{
  "description": "200자 이내 매력적인 한국어 상품 설명 (구매 욕구를 자극하는 문장)",
  "description_en": "English description (100 words max)",
  "recommended_price_krw": 추천 원화 가격 (숫자만),
  "recommended_price_usd": 추천 달러 가격 (숫자만, 소수점 2자리),
  "tags": ["태그1", "태그2", "태그3"],
  "thumbnail_prompt": "썸네일 이미지 생성에 쓸 영문 프롬프트 (DALL-E용)",
  "seo_title": "검색 최적화용 제목 (50자 이내)"
}
`

  const response = await anthropic.messages.create({
    model:      'claude-3-5-sonnet-20241022',
    max_tokens: 1024,
    messages:   [{ role: 'user', content: prompt }],
  })

  const raw  = response.content[0].type === 'text' ? response.content[0].text : ''
  const json = raw.match(/\\{[\\s\\S]+\\}/)?.[0]
  if (!json) throw new Error('Claude 응답 파싱 실패')

  const generated = JSON.parse(json)
  log('ProductAgent', 'AI 상품 정보 생성 완료', {
    desc:  generated.description?.slice(0, 50) + '...',
    price: `₩${generated.recommended_price_krw?.toLocaleString()}`,
  })

  // DB에 저장
  const { data: product, error } = await supabase.from('products').insert({
    creator_id:    creatorId,
    title,
    description:   generated.description,
    product_type:  productType || 'digital_file',
    price_krw:     priceKrw || generated.recommended_price_krw,
    price_usd:     generated.recommended_price_usd,
    is_active:     false,  // 검토 후 직접 공개
    metadata:      { generated, seo_title: generated.seo_title, tags: generated.tags },
  }).select().single()

  if (error) throw new Error(`DB 저장 실패: ${error.message}`)

  log('ProductAgent', '상품 DB 저장 완료', { id: product.id })
  return { success: true, product, generated }
}

// ════════════════════════════════════════════════════════════
// AGENT 3: AI 고객 지원 에이전트
// 문의 수신 → Claude 1차 답변 → 신뢰도 판단 → 에스컬레이션
// ════════════════════════════════════════════════════════════
export async function runSupportAgent({
  creatorId, buyerEmail, message, orderId, language = 'ko'
}) {
  log('SupportAgent', `문의 처리: ${buyerEmail}`)
  if (!anthropic) throw new Error('ANTHROPIC_API_KEY 미설정')

  // 주문 컨텍스트 조회
  let orderCtx = ''
  if (orderId && supabase) {
    const { data: order } = await supabase
      .from('orders')
      .select('status, amount_krw, created_at, download_expires_at, download_count, products(title)')
      .eq('id', orderId).eq('buyer_email', buyerEmail).single()
    if (order) {
      orderCtx = `주문: ${order.products?.title}, ₩${order.amount_krw.toLocaleString()}, 상태: ${order.status}, 다운로드: ${order.download_count}회`
    }
  }

  // 크리에이터 정보
  const { data: creator } = supabase
    ? await supabase.from('profiles').select('display_name').eq('id', creatorId).single()
    : { data: null }

  const system = `당신은 "${creator?.display_name || '크리에이터'}"의 고객 지원 AI입니다.
${language === 'ko' ? '한국어로 답변하세요.' : language === 'ja' ? '日本語で返答してください。' : 'Reply in English.'}
${orderCtx ? `\n관련 주문: ${orderCtx}` : ''}

반드시 아래 JSON만 반환:
{"reply":"답변내용","confidence":0.0~1.0,"needs_human":true/false,"suggested_tags":["태그"],"action":null또는"resend_download"또는"refund_review"}`

  const res = await anthropic.messages.create({
    model:      'claude-3-5-sonnet-20241022',
    max_tokens: 800,
    system,
    messages:   [{ role: 'user', content: message }],
  })

  const raw    = res.content[0].type === 'text' ? res.content[0].text : '{}'
  const parsed = JSON.parse(raw.match(/\\{[\\s\\S]+\\}/)?.[0] || '{}')

  log('SupportAgent', 'AI 답변 생성', {
    confidence:  parsed.confidence,
    needs_human: parsed.needs_human,
    action:      parsed.action,
  })

  // 티켓 DB 저장
  if (supabase) {
    await supabase.from('support_tickets').insert({
      creator_id:      creatorId,
      buyer_email:     buyerEmail,
      order_id:        orderId || null,
      message,
      language,
      ai_reply:        parsed.reply,
      ai_confidence:   parsed.confidence,
      ai_needs_human:  parsed.needs_human,
      ai_tags:         parsed.suggested_tags,
      status:          parsed.needs_human ? 'open' : 'ai_replied',
    })
  }

  // 자동 액션 처리
  if (parsed.action === 'resend_download' && orderId) {
    await resendDownloadLink(orderId, buyerEmail)
    log('SupportAgent', '다운로드 링크 재발송')
  }

  // 이메일 자동 발송 (신뢰도 80% 이상, 사람 필요 없을 때)
  if (!parsed.needs_human && parsed.confidence >= 0.8 && resend) {
    await resend.emails.send({
      from:    `${creator?.display_name || APP_NAME} Support <${RESEND_FROM_EMAIL}>`,
      to:      buyerEmail,
      subject: `[${creator?.display_name || APP_NAME}] 문의 답변`,
      html:    `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px;">
        <h2>${creator?.display_name || APP_NAME} 고객 지원</h2>
        <div style="background:#f8fafc;border-radius:12px;padding:20px;line-height:1.8;color:#374151;">
          ${parsed.reply.replace(/\n/g, '<br>')}
        </div>
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">AI 1차 자동 답변입니다.</p>
      </div>`,
    })
    log('SupportAgent', '자동 이메일 발송 완료')
  }

  // 에스컬레이션 알림 (needs_human = true)
  if (parsed.needs_human) {
    log('SupportAgent', '⚠️ 에스컬레이션 필요 → 담당자 알림', { email: buyerEmail })
    // 여기서 Slack / 이메일 / 카카오톡 알림 추가 가능
    await notifyEscalation({ buyerEmail, message, aiReply: parsed.reply, creatorId })
  }

  return { success: true, ...parsed }
}

// ════════════════════════════════════════════════════════════
// AGENT 4: 배포 자동화 에이전트
// Git push → 빌드 → Vercel 배포 → Webhook 검증
// ════════════════════════════════════════════════════════════
export async function runDeployAgent({ commitMessage = '자동 배포', skipTests = false } = {}) {
  log('DeployAgent', '배포 파이프라인 시작')
  const steps = []

  try {
    // ① Git 상태 확인
    const status = execSync('git status --porcelain', { encoding: 'utf8' }).trim()
    if (status) {
      execSync(`git add -A && git commit -m "${commitMessage} [auto]"`)
      steps.push('✅ Git commit')
      log('DeployAgent', 'Git commit 완료')
    } else {
      steps.push('⏭ 변경사항 없음')
    }

    // ② 타입 체크 (선택)
    if (!skipTests) {
      try {
        execSync('npm run type-check', { stdio: 'pipe' })
        steps.push('✅ TypeScript 검사')
      } catch {
        steps.push('⚠️ 타입 오류 (계속 진행)')
      }
    }

    // ③ Vercel 배포
    log('DeployAgent', 'Vercel 배포 중...')
    const deployOutput = execSync('vercel --prod --yes 2>&1', { encoding: 'utf8' })
    const deployUrl = deployOutput.match(/https:\/\/[^\s]+\.vercel\.app/)?.[0]
    steps.push(`✅ Vercel 배포${deployUrl ? `: ${deployUrl}` : ''}`)
    log('DeployAgent', '배포 완료', { url: deployUrl })

    // ④ 헬스 체크
    if (deployUrl) {
      await new Promise(r => setTimeout(r, 5000)) // 5초 대기
      try {
        const healthRes = await fetch(`${deployUrl}/api/health`)
        steps.push(healthRes.ok ? '✅ 헬스 체크 통과' : '⚠️ 헬스 체크 응답 이상')
      } catch {
        steps.push('⚠️ 헬스 체크 실패 (URL 확인 필요)')
      }
    }

    // ⑤ Git push
    try {
      execSync('git push')
      steps.push('✅ Git push')
    } catch {
      steps.push('⚠️ Git push 실패 (원격 저장소 확인)')
    }

    log('DeployAgent', '배포 파이프라인 완료', { steps })
    return { success: true, steps, deployUrl }

  } catch (e) {
    steps.push(`❌ 오류: ${e.message}`)
    log('DeployAgent', '배포 실패', { error: e.message, steps })
    return { success: false, steps, error: e.message }
  }
}

// ════════════════════════════════════════════════════════════
// 유틸 함수
// ════════════════════════════════════════════════════════════
async function resendDownloadLink(orderId, email) {
  if (!supabase || !resend) return
  const { data: order } = await supabase
    .from('orders').select('*, products(title)').eq('id', orderId).single()
  if (!order?.download_token) return
  const url = `${APP_URL}/download/${order.download_token}`
  await resend.emails.send({
    from:    `${APP_NAME} <${RESEND_FROM_EMAIL}>`,
    to:      email,
    subject: `📥 다운로드 링크 재발송: ${order.products?.title}`,
    html:    `<p>요청하신 다운로드 링크입니다: <a href="${url}">${url}</a></p>`,
  })
}

async function notifyEscalation({ buyerEmail, message, aiReply, creatorId }) {
  if (!resend || !RESEND_FROM_EMAIL) return
  // 크리에이터에게 에스컬레이션 알림 이메일
  const { data: creator } = supabase
    ? await supabase.from('profiles').select('id').eq('id', creatorId).single()
    : { data: null }

  await resend.emails.send({
    from:    `${APP_NAME} System <${RESEND_FROM_EMAIL}>`,
    to:      RESEND_FROM_EMAIL, // 관리자 이메일
    subject: `⚠️ 고객 문의 담당자 확인 필요: ${buyerEmail}`,
    html: `
      <h3>고객 문의 에스컬레이션</h3>
      <p><b>구매자:</b> ${buyerEmail}</p>
      <p><b>문의 내용:</b> ${message}</p>
      <hr>
      <p><b>AI 답변 (발송 안 됨):</b> ${aiReply}</p>
      <p style="color:#ef4444">AI 신뢰도가 낮아 담당자 확인이 필요합니다.</p>
    `,
  })
}

function formatMethod(m) {
  return { card:'카드', kakao_pay:'카카오페이', naver_pay:'네이버페이', paypal:'PayPal' }[m] || m
}

function buildPurchaseEmailHtml({ buyerName, productTitle, amountKrw, downloadUrl, expiresAt, creatorName }) {
  return `<!DOCTYPE html><html lang="ko"><body style="margin:0;padding:0;background:#f4f4f8;font-family:sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;"><tr><td align="center">
  <table width="520" cellpadding="0" cellspacing="0" style="background:white;border-radius:20px;overflow:hidden;">
    <tr><td style="background:linear-gradient(135deg,#1e1b4b,#4338ca);padding:36px;text-align:center;">
      <div style="font-size:28px;margin-bottom:8px;">✅</div>
      <h1 style="color:white;font-size:22px;margin:0;">결제 완료!</h1>
      <p style="color:rgba(255,255,255,0.7);margin:8px 0 0;">${creatorName}의 상품을 구매해 주셔서 감사합니다</p>
    </td></tr>
    <tr><td style="padding:32px;">
      <p>안녕하세요, <b>${buyerName}</b>님!</p>
      <table width="100%" style="background:#f8f7ff;border-radius:12px;margin:16px 0;">
        <tr><td style="padding:16px 20px;">
          <table width="100%"><tr><td style="color:#6b7280;font-size:13px;">상품명</td><td style="font-weight:600;font-size:13px;">${productTitle}</td></tr>
          <tr><td style="color:#6b7280;font-size:13px;">결제 금액</td><td style="color:#4338ca;font-weight:700;font-size:15px;">₩${amountKrw.toLocaleString()}</td></tr>
          <tr><td style="color:#6b7280;font-size:13px;">만료 시간</td><td style="color:#dc2626;font-size:13px;">${expiresAt}</td></tr></table>
        </td></tr>
      </table>
      <div style="text-align:center;margin:24px 0;">
        <a href="${downloadUrl}" style="background:linear-gradient(135deg,#4f46e5,#7c3aed);color:white;padding:15px 40px;border-radius:100px;text-decoration:none;font-size:15px;font-weight:600;">📥 파일 다운로드</a>
      </div>
    </td></tr>
  </table></td></tr></table></body></html>`
}

// ════════════════════════════════════════════════════════════
// CLI 진입점
// ════════════════════════════════════════════════════════════
import { fileURLToPath } from 'url'
const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const command = process.argv[2]

  if (command === 'payment') {
  const orderId = process.argv[3]
  if (!orderId) { console.error('Usage: node pipeline.mjs payment <order_id>'); process.exit(1) }
  runPaymentPipeline(orderId).then(r => console.log('\n결과:', JSON.stringify(r, null, 2))).catch(console.error)

} else if (command === 'product') {
  const [,, , creatorId, title, price] = process.argv
  if (!creatorId || !title) { console.error('Usage: node pipeline.mjs product <creator_id> <title> [price]'); process.exit(1) }
  runProductAgent({ creatorId, title, priceKrw: parseInt(price) || 0 })
    .then(r => console.log('\n생성된 상품:', JSON.stringify(r.generated, null, 2))).catch(console.error)

} else if (command === 'support') {
  const [,, , creatorId, email, ...msgParts] = process.argv
  const message = msgParts.join(' ')
  if (!creatorId || !email || !message) { console.error('Usage: node pipeline.mjs support <creator_id> <email> <message>'); process.exit(1) }
  runSupportAgent({ creatorId, buyerEmail: email, message })
    .then(r => console.log('\nAI 답변:', r.reply, `\n신뢰도: ${r.confidence}`)).catch(console.error)

} else if (command === 'deploy') {
  const msg = process.argv[3] || '기능 업데이트'
  runDeployAgent({ commitMessage: msg })
    .then(r => console.log('\n배포 결과:', JSON.stringify(r, null, 2))).catch(console.error)

} else if (command === 'all') {
  console.log('\n🔄 전체 파이프라인 연동 테스트\n')
  Promise.all([
    runProductAgent({ creatorId: 'test', title: '노션 마스터 템플릿', priceKrw: 9900, rawNotes: '40페이지 PDF 포함' })
      .then(r => ({ agent: 'ProductAgent', ok: r.success, desc: r.generated?.description?.slice(0,50) })),
    runSupportAgent({ creatorId: 'test', buyerEmail: 'test@example.com', message: '파일 다운로드가 안 됩니다' })
      .then(r => ({ agent: 'SupportAgent', ok: r.success, confidence: r.confidence })),
  ]).then(results => {
    console.table(results)
    console.log('\n✅ 전체 에이전트 테스트 완료')
  }).catch(console.error)

} else {
  console.log(`
CreatorHub AI 에이전트 파이프라인

사용법:
  node agents/pipeline.mjs payment <order_id>          결제 완료 처리
  node agents/pipeline.mjs product <id> <title> [price] AI 상품 생성
  node agents/pipeline.mjs support <id> <email> <msg>   AI 고객 지원
  node agents/pipeline.mjs deploy [commit message]       배포 자동화
  node agents/pipeline.mjs all                           전체 테스트
`)
  }
}
