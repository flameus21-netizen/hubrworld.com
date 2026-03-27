#!/usr/bin/env node
// scripts/setup.mjs
// 🚀 CreatorHub 완전 자동화 셋업 스크립트
// 실행: node scripts/setup.mjs

import { execSync, spawn } from 'child_process'
import { existsSync, writeFileSync, readFileSync } from 'fs'
import { createInterface } from 'readline'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

// ── 컬러 출력 ──────────────────────────────────────────────
const c = {
  reset:  '\x1b[0m',
  bold:   '\x1b[1m',
  green:  '\x1b[32m',
  blue:   '\x1b[34m',
  yellow: '\x1b[33m',
  red:    '\x1b[31m',
  cyan:   '\x1b[36m',
  gray:   '\x1b[90m',
}
const log  = (msg)       => console.log(`${c.green}✅${c.reset} ${msg}`)
const info = (msg)       => console.log(`${c.blue}ℹ️ ${c.reset} ${msg}`)
const warn = (msg)       => console.log(`${c.yellow}⚠️ ${c.reset} ${msg}`)
const err  = (msg)       => console.log(`${c.red}❌${c.reset} ${msg}`)
const head = (msg)       => console.log(`\n${c.bold}${c.cyan}${'─'.repeat(50)}${c.reset}\n${c.bold}${msg}${c.reset}\n`)
const run  = (cmd, opts) => execSync(cmd, { stdio: 'inherit', cwd: ROOT, ...opts })
const runQ = (cmd, opts) => execSync(cmd, { stdio: 'pipe',    cwd: ROOT, ...opts }).toString().trim()

// ── 인터랙티브 입력 ────────────────────────────────────────
function prompt(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  return new Promise(resolve => rl.question(`${c.yellow}?${c.reset} ${question}: `, ans => {
    rl.close()
    resolve(ans.trim())
  }))
}

async function promptEnv(key, description, defaultVal = '') {
  const existing = process.env[key] || defaultVal
  const display  = existing ? ` [현재: ${existing.slice(0,8)}...]` : ''
  const answer   = await prompt(`${description}${display} (Enter 건너뜀)`)
  return answer || existing
}

// ─────────────────────────────────────────────────────────────
async function main() {
  console.clear()
  console.log(`
${c.bold}${c.cyan}
   ██████╗██████╗ ███████╗ █████╗ ████████╗ ██████╗ ██████╗
  ██╔════╝██╔══██╗██╔════╝██╔══██╗╚══██╔══╝██╔═══██╗██╔══██╗
  ██║     ██████╔╝█████╗  ███████║   ██║   ██║   ██║██████╔╝
  ██║     ██╔══██╗██╔══╝  ██╔══██║   ██║   ██║   ██║██╔══██╗
  ╚██████╗██║  ██║███████╗██║  ██║   ██║   ╚██████╔╝██║  ██║
   ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝
${c.reset}${c.bold}  CreatorHub 완전 자동화 셋업 v2.0${c.reset}
  결제 · 이메일 · Notion · AI 고객지원 · 배포 파이프라인
`)

  // ──────────────────────────────────────────────
  // PHASE 1: 환경 체크
  // ──────────────────────────────────────────────
  head('PHASE 1 — 환경 체크')

  const checks = {
    'Node.js 18+': () => { const v = parseInt(process.version.slice(1)); if (v < 18) throw new Error(`Node ${process.version} → 18+ 필요`) },
    'npm':         () => runQ('npm --version'),
    'git':         () => runQ('git --version'),
  }

  for (const [name, fn] of Object.entries(checks)) {
    try { fn(); log(name) }
    catch (e) { err(`${name}: ${e.message}`); process.exit(1) }
  }

  // Supabase CLI 체크 (없으면 설치)
  try {
    runQ('supabase --version')
    log('Supabase CLI')
  } catch {
    warn('Supabase CLI 없음 → 설치 중...')
    run('npm install -g supabase')
    log('Supabase CLI 설치 완료')
  }

  // Vercel CLI 체크
  try {
    runQ('vercel --version')
    log('Vercel CLI')
  } catch {
    warn('Vercel CLI 없음 → 설치 중...')
    run('npm install -g vercel')
    log('Vercel CLI 설치 완료')
  }

  // ──────────────────────────────────────────────
  // PHASE 2: 환경변수 수집
  // ──────────────────────────────────────────────
  head('PHASE 2 — 환경변수 설정')
  info('.env.local 파일을 자동 생성합니다')

  const envPath = path.join(ROOT, '.env.local')
  const existing = existsSync(envPath)
    ? Object.fromEntries(
        readFileSync(envPath, 'utf8')
          .split('\n')
          .filter(l => l.includes('=') && !l.startsWith('#'))
          .map(l => l.split('=').map(s => s.trim()))
          .filter(([k]) => k)
          .map(([k, ...v]) => [k, v.join('=')])
      )
    : {}

  const env = { ...existing }

  const fields = [
    { key: 'NEXT_PUBLIC_SUPABASE_URL',          label: 'Supabase URL (supabase.com → 프로젝트 → Settings → API)' },
    { key: 'NEXT_PUBLIC_SUPABASE_ANON_KEY',     label: 'Supabase Anon Key' },
    { key: 'SUPABASE_SERVICE_ROLE_KEY',         label: 'Supabase Service Role Key (절대 공개 금지!)' },
    { key: 'NEXT_PUBLIC_PORTONE_STORE_ID',      label: '포트원 Store ID (admin.portone.io)' },
    { key: 'NEXT_PUBLIC_PORTONE_CHANNEL_KEY_CARD',  label: '포트원 카드 채널키' },
    { key: 'NEXT_PUBLIC_PORTONE_CHANNEL_KEY_KAKAO', label: '포트원 카카오페이 채널키' },
    { key: 'NEXT_PUBLIC_PORTONE_CHANNEL_KEY_NAVER', label: '포트원 네이버페이 채널키' },
    { key: 'PORTONE_API_SECRET',                label: '포트원 API Secret' },
    { key: 'NEXT_PUBLIC_PAYPAL_CLIENT_ID',      label: 'PayPal Client ID (developer.paypal.com)' },
    { key: 'PAYPAL_CLIENT_SECRET',              label: 'PayPal Client Secret' },
    { key: 'RESEND_API_KEY',                    label: 'Resend API Key (resend.com)' },
    { key: 'RESEND_FROM_EMAIL',                 label: '발신 이메일 주소' },
    { key: 'ANTHROPIC_API_KEY',                 label: 'Anthropic API Key (console.anthropic.com)' },
    { key: 'NOTION_API_KEY',                    label: 'Notion API Key (notion.so/my-integrations)' },
    { key: 'NOTION_ORDERS_DB_ID',               label: 'Notion 주문 DB ID (나중에 자동 생성 가능)' },
  ]

  for (const { key, label } of fields) {
    const val = await promptEnv(key, label, env[key] || '')
    if (val) env[key] = val
  }

  // APP URL은 배포 후 자동 설정 (일단 localhost)
  env['NEXT_PUBLIC_APP_URL']     = env['NEXT_PUBLIC_APP_URL'] || 'http://localhost:3000'
  env['NEXT_PUBLIC_APP_NAME']    = env['NEXT_PUBLIC_APP_NAME'] || 'CreatorHub'
  env['PAYPAL_MODE']             = env['PAYPAL_MODE'] || 'sandbox'
  env['NEXT_PUBLIC_DEFAULT_LOCALE'] = 'ko'
  env['DOWNLOAD_LINK_EXPIRES_HOURS'] = '48'
  env['NEXT_PUBLIC_STORAGE_BUCKET']  = 'digital-products'

  // .env.local 저장
  const envContent = Object.entries(env)
    .map(([k, v]) => `${k}=${v}`)
    .join('\n')
  writeFileSync(envPath, envContent)
  log(`.env.local 저장 완료 (${Object.keys(env).length}개 변수)`)

  // ──────────────────────────────────────────────
  // PHASE 3: 의존성 설치
  // ──────────────────────────────────────────────
  head('PHASE 3 — 의존성 설치')
  run('npm install')
  log('npm install 완료')

  // ──────────────────────────────────────────────
  // PHASE 4: Supabase DB 마이그레이션
  // ──────────────────────────────────────────────
  head('PHASE 4 — Supabase DB 설정')

  if (env['NEXT_PUBLIC_SUPABASE_URL'] && env['SUPABASE_SERVICE_ROLE_KEY']) {
    const doMigrate = await prompt('DB 마이그레이션을 실행할까요? (y/n)')
    if (doMigrate.toLowerCase() === 'y') {
      try {
        // supabase CLI로 직접 실행
        run(`supabase db push --project-ref ${env['NEXT_PUBLIC_SUPABASE_URL'].split('//')[1].split('.')[0]}`)
        log('DB 마이그레이션 완료')
      } catch {
        warn('CLI 마이그레이션 실패 → Supabase Dashboard에서 수동으로 SQL 실행해 주세요')
        info('파일: supabase/migrations/001_initial_schema.sql')
      }
    }
  } else {
    warn('Supabase 키 미설정 → DB 마이그레이션 건너뜀')
  }

  // ──────────────────────────────────────────────
  // PHASE 5: Notion DB 자동 생성
  // ──────────────────────────────────────────────
  head('PHASE 5 — Notion DB 자동 생성')

  if (env['NOTION_API_KEY'] && !env['NOTION_ORDERS_DB_ID']) {
    const notionPageId = await prompt('Notion 페이지 ID 입력 (건너뜀: Enter)')
    if (notionPageId) {
      try {
        const res = await fetch('http://localhost:3000/api/notion-sync', {
          method:  'PUT',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({ page_id: notionPageId }),
        })
        if (res.ok) {
          const data = await res.json()
          env['NOTION_ORDERS_DB_ID'] = data.database_id
          writeFileSync(envPath, Object.entries(env).map(([k,v]) => `${k}=${v}`).join('\n'))
          log(`Notion DB 생성: ${data.database_id}`)
        }
      } catch {
        info('서버 실행 후 PUT /api/notion-sync 로 DB 생성 가능')
      }
    }
  } else if (env['NOTION_ORDERS_DB_ID']) {
    log('Notion DB 이미 설정됨')
  }

  // ──────────────────────────────────────────────
  // PHASE 6: 빌드 테스트
  // ──────────────────────────────────────────────
  head('PHASE 6 — 빌드 검증')
  try {
    run('npm run type-check')
    log('TypeScript 타입 체크 통과')
  } catch {
    warn('타입 오류 있음 → 배포는 계속 진행 가능')
  }

  // ──────────────────────────────────────────────
  // PHASE 7: Vercel 배포
  // ──────────────────────────────────────────────
  head('PHASE 7 — Vercel 배포')

  const doDeploy = await prompt('Vercel에 배포할까요? (y/n)')
  if (doDeploy.toLowerCase() === 'y') {
    try {
      // 환경변수를 Vercel에 자동 등록
      info('Vercel 환경변수 등록 중...')
      for (const [key, val] of Object.entries(env)) {
        if (!val) continue
        try {
          runQ(`vercel env add ${key} production <<< "${val}"`, { shell: true })
        } catch { /* 이미 있으면 무시 */ }
      }

      // 프로덕션 배포
      run('vercel --prod --yes')
      log('Vercel 배포 완료!')

      // 배포 URL 가져오기
      const deployUrl = runQ('vercel inspect --wait 2>/dev/null | grep "Production" | head -1', { shell: true })
      if (deployUrl) {
        info(`배포 URL: ${deployUrl}`)
        env['NEXT_PUBLIC_APP_URL'] = deployUrl.trim()
        writeFileSync(envPath, Object.entries(env).map(([k,v]) => `${k}=${v}`).join('\n'))
      }
    } catch (e) {
      err(`Vercel 배포 실패: ${e.message}`)
      info('수동 배포: vercel --prod')
    }
  }

  // ──────────────────────────────────────────────
  // PHASE 8: Webhook URL 출력
  // ──────────────────────────────────────────────
  head('PHASE 8 — Webhook 등록 안내')

  const appUrl = env['NEXT_PUBLIC_APP_URL'] || 'https://your-domain.vercel.app'
  console.log(`
${c.bold}포트원 Webhook URL:${c.reset}
  ${c.cyan}${appUrl}/api/webhook?gateway=portone${c.reset}
  → admin.portone.io → 결제 알림 → URL 등록

${c.bold}PayPal Webhook URL:${c.reset}
  ${c.cyan}${appUrl}/api/webhook?gateway=paypal${c.reset}
  → developer.paypal.com → Webhooks → Add Webhook

${c.bold}이벤트:${c.reset}
  포트원: Transaction.Paid
  PayPal:  CHECKOUT.ORDER.APPROVED
`)

  // ──────────────────────────────────────────────
  // 완료 요약
  // ──────────────────────────────────────────────
  head('🎉 설정 완료!')
  console.log(`
${c.green}개발 서버 시작:${c.reset}   npm run dev
${c.green}프로덕션 배포:${c.reset}    npm run deploy
${c.green}에이전트 실행:${c.reset}    node agents/pipeline.mjs
${c.green}자동화 상태:${c.reset}      node agents/health-check.mjs
`)
}

main().catch(e => { err(e.message); process.exit(1) })
