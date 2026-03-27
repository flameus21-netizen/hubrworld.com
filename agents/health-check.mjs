#!/usr/bin/env node
// agents/health-check.mjs
// 🩺 전체 서비스 상태 모니터링 에이전트
// 실행: node agents/health-check.mjs
// 상시 감시: node agents/health-check.mjs --watch

import { config } from 'dotenv'
config({ path: '.env.local', override: true })

const watchMode = process.argv.includes('--watch')
const CHECK_INTERVAL_MS = 5 * 60 * 1000 // 5분

// ── 상태 표시 ──────────────────────────────────────────────
const status = {
  ok:   (name, detail = '') => ({ name, status: '✅ 정상', detail }),
  warn: (name, detail = '') => ({ name, status: '⚠️ 경고', detail }),
  err:  (name, detail = '') => ({ name, status: '❌ 오류', detail }),
  skip: (name, detail = '') => ({ name, status: '⏭ 미설정', detail }),
}

export async function checkAll() {
  const ts = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })
  console.log(`\n🩺 CreatorHub 시스템 상태  [${ts}]\n${'─'.repeat(56)}`)

  const results = await Promise.allSettled([
    checkSupabase(),
    checkPortOne(),
    checkPayPal(),
    checkResend(),
    checkAnthropic(),
    checkNotion(),
    checkApp(),
    checkPendingOrders(),
    checkFailedWebhooks(),
  ])

  const checks = results.map(r => r.status === 'fulfilled' ? r.value : status.err('체크 실패', r.reason?.message))

  // 테이블 출력
  const maxNameLen = Math.max(...checks.map(c => c.name.length))
  checks.forEach(c => {
    const pad = ' '.repeat(maxNameLen - c.name.length + 2)
    const detail = c.detail ? `  ${c.detail}` : ''
    console.log(`  ${c.name}${pad}${c.status}${detail}`)
  })

  const errors = checks.filter(c => c.status.includes('❌'))
  const warns  = checks.filter(c => c.status.includes('⚠️'))

  console.log(`\n${'─'.repeat(56)}`)
  if (errors.length === 0 && warns.length === 0) {
    console.log(`  🎉 모든 시스템 정상\n`)
  } else {
    if (errors.length) console.log(`  ❌ 오류 ${errors.length}개: ${errors.map(e => e.name).join(', ')}`)
    if (warns.length)  console.log(`  ⚠️ 경고 ${warns.length}개: ${warns.map(w => w.name).join(', ')}`)
    console.log()
  }

  if (watchMode) {
    console.log(`  다음 체크: ${Math.round(CHECK_INTERVAL_MS / 60000)}분 후 (Ctrl+C 종료)`)
  }

  return checks
}

// ── 개별 체크 함수 ─────────────────────────────────────────

async function checkSupabase() {
  const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env
  if (!NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return status.skip('Supabase', '키 미설정')
  try {
    const res = await fetch(`${NEXT_PUBLIC_SUPABASE_URL}/rest/v1/profiles?select=count&limit=1`, {
      headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}` },
    })
    return res.ok ? status.ok('Supabase DB') : status.err('Supabase DB', `HTTP ${res.status}`)
  } catch (e) {
    return status.err('Supabase DB', e.message)
  }
}

async function checkPortOne() {
  const { NEXT_PUBLIC_PORTONE_STORE_ID } = process.env
  if (!NEXT_PUBLIC_PORTONE_STORE_ID) return status.skip('포트원', 'Store ID 미설정')
  // 포트원 스토어 ID 형식만 체크 (실제 API 호출은 Auth 필요)
  const valid = NEXT_PUBLIC_PORTONE_STORE_ID.startsWith('store-')
  return valid ? status.ok('포트원') : status.warn('포트원', 'Store ID 형식 확인 필요')
}

async function checkPayPal() {
  const { PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET } = process.env
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) return status.skip('PayPal', '키 미설정')
  try {
    const creds = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64')
    const base  = process.env.PAYPAL_API_URL || 'https://api-m.sandbox.paypal.com'
    const res   = await fetch(`${base}/v1/oauth2/token`, {
      method: 'POST', headers: { Authorization: `Basic ${creds}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=client_credentials',
    })
    const mode = base.includes('sandbox') ? '샌드박스' : '라이브'
    return res.ok ? status.ok('PayPal', mode) : status.err('PayPal', `인증 실패 ${res.status}`)
  } catch (e) {
    return status.err('PayPal', e.message)
  }
}

async function checkResend() {
  const { RESEND_API_KEY } = process.env
  if (!RESEND_API_KEY) return status.skip('Resend', 'API 키 미설정')
  try {
    const res = await fetch('https://api.resend.com/domains', {
      headers: { Authorization: `Bearer ${RESEND_API_KEY}` },
    })
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      if (res.status === 401 && errorData?.name === 'restricted_api_key') {
        return status.ok('Resend', '발송 전용 키 (도메인 확인 불가)')
      }
      return status.err('Resend', `HTTP ${res.status}`)
    }
    
    const data = await res.json()
    const verified = data.data?.filter(d => d.status === 'verified').length || 0
    return verified > 0
      ? status.ok('Resend', `도메인 ${verified}개 인증됨`)
      : status.warn('Resend', '인증된 도메인 없음')
  } catch (e) {
    return status.err('Resend', e.message)
  }
}

async function checkAnthropic() {
  const { ANTHROPIC_API_KEY } = process.env
  if (!ANTHROPIC_API_KEY) return status.skip('Anthropic AI', 'API 키 미설정')
  try {
    const res = await fetch('https://api.anthropic.com/v1/models', {
      headers: { 'x-api-key': ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    })
    return res.ok ? status.ok('Anthropic AI', 'Claude 연결됨') : status.err('Anthropic AI', `HTTP ${res.status}`)
  } catch (e) {
    return status.err('Anthropic AI', e.message)
  }
}

async function checkNotion() {
  const { NOTION_API_KEY, NOTION_ORDERS_DB_ID } = process.env
  if (!NOTION_API_KEY) return status.skip('Notion', 'API 키 미설정')
  try {
    const res = await fetch('https://api.notion.com/v1/users/me', {
      headers: { Authorization: `Bearer ${NOTION_API_KEY}`, 'Notion-Version': '2022-06-28' },
    })
    if (!res.ok) return status.err('Notion', `HTTP ${res.status}`)
    const data = await res.json()
    const dbSet = NOTION_ORDERS_DB_ID ? '주문 DB 연결됨' : '주문 DB 미설정'
    return status.ok('Notion', `${data.name || '연결됨'} · ${dbSet}`)
  } catch (e) {
    return status.err('Notion', e.message)
  }
}

async function checkApp() {
  const { NEXT_PUBLIC_APP_URL } = process.env
  if (!NEXT_PUBLIC_APP_URL || NEXT_PUBLIC_APP_URL.includes('localhost')) return status.skip('배포 URL', 'localhost')
  try {
    const res = await fetch(`${NEXT_PUBLIC_APP_URL}/api/health`, { signal: AbortSignal.timeout(5000) })
    return res.ok ? status.ok('앱 배포', NEXT_PUBLIC_APP_URL) : status.warn('앱 배포', `HTTP ${res.status}`)
  } catch {
    return status.warn('앱 배포', '응답 없음 (5초 초과)')
  }
}

async function checkPendingOrders() {
  const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env
  if (!NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return status.skip('미결 주문', 'Supabase 미설정')
  try {
    const res = await fetch(
      `${NEXT_PUBLIC_SUPABASE_URL}/rest/v1/orders?status=eq.pending&created_at=lt.${new Date(Date.now() - 30 * 60 * 1000).toISOString()}&select=count`,
      { headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, Prefer: 'count=exact' } }
    )
    const count = parseInt(res.headers.get('content-range')?.split('/')?.[1] || '0')
    return count > 0
      ? status.warn('미결 주문', `${count}건 30분 이상 pending → 확인 필요`)
      : status.ok('미결 주문', '모두 처리됨')
  } catch (e) {
    return status.err('미결 주문', e.message)
  }
}

async function checkFailedWebhooks() {
  const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env
  if (!NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return status.skip('Webhook 오류', 'Supabase 미설정')
  try {
    const res = await fetch(
      `${NEXT_PUBLIC_SUPABASE_URL}/rest/v1/webhook_logs?processed=eq.false&created_at=gt.${new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()}&select=count`,
      { headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, Prefer: 'count=exact' } }
    )
    const count = parseInt(res.headers.get('content-range')?.split('/')?.[1] || '0')
    return count > 0
      ? status.warn('Webhook 오류', `최근 24시간 내 ${count}건 실패`)
      : status.ok('Webhook 로그', '오류 없음')
  } catch (e) {
    return status.err('Webhook 로그', e.message)
  }
}

// ── 실행 ──────────────────────────────────────────────────
import { fileURLToPath } from 'url'
const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  if (watchMode) {
    checkAll()
    setInterval(checkAll, CHECK_INTERVAL_MS)
  } else {
    checkAll().then(checks => {
      const hasError = checks.some(c => c.status.includes('❌'))
      process.exit(hasError ? 1 : 0)
    })
  }
}
