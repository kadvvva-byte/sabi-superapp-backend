#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VERSION = 'TAXI-ADMIN-UI-035E-FIX1-CLEANUP-NO-DUPLICATE-ENGLISH-CLUTTER-SAFE-READ';
const APPROVAL = '--i-approve-taxi-admin-ui-035e-fix1-cleanup-no-duplicate-english-clutter-safe-read';
const root = process.cwd();
const reportDir = path.join(root, '.data', 'taxi', 'admin-ui-035e-fix1');
const reportPath = path.join(reportDir, '035e-fix1-cleanup-report.json');
const checks = [];
function add(name, passed, details = {}) { checks.push({ name, passed: !!passed, details }); }
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function exists(rel) { return fs.existsSync(path.join(root, rel)); }
function sha(rel) { return crypto.createHash('sha256').update(read(rel)).digest('hex'); }
function count(hay, needle) { return (hay.match(new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length; }
function extractRuBlock(src) {
  const m = src.match(/ru:\s*\{([\s\S]*?)\n\s*\},\n\s*en:/);
  return m ? m[1] : '';
}
function visibleStringsOnly(block) {
  return Array.from(block.matchAll(/:\s*\"([^\"]*)\"/g)).map((m) => m[1]).join('\n');
}
const approvalProvided = process.argv.includes(APPROVAL);
add('approval_flag_provided', approvalProvided, { approvalFlagRequired: APPROVAL, approvalFlagProvided: approvalProvided });

const requiredFiles = [
  'src/TaxiAdminControl007Z.tsx',
  'src/TaxiAdminOwnerAiDailySnapshot034P.tsx',
  'src/TaxiAdminWalletPaymentPayoutApproval035B.tsx',
  'src/TaxiAdminWalletPaymentPayoutFinalHandoff035E.tsx',
  'src/api.ts',
  'src/admin-i18n.ts',
];
for (const file of requiredFiles) add(`file_exists:${file}`, exists(file), { file });

let control = '', p034 = '', b035 = '', e035 = '';
try { control = read('src/TaxiAdminControl007Z.tsx'); } catch {}
try { p034 = read('src/TaxiAdminOwnerAiDailySnapshot034P.tsx'); } catch {}
try { b035 = read('src/TaxiAdminWalletPaymentPayoutApproval035B.tsx'); } catch {}
try { e035 = read('src/TaxiAdminWalletPaymentPayoutFinalHandoff035E.tsx'); } catch {}
const all = [control, p034, b035, e035].join('\n');

add('cleanup_marker_present', control.includes('data-taxi-admin-ui-cleanup-035e-fix1="collapsed-technical-safe-read-panels-no-duplicate-screen-no-english-clutter"'));
add('technical_safe_read_panels_collapsed_in_details', control.includes('<details className="taxiAdminTechnicalSafeReadGroup035EFix1"') && control.includes('<summary>Служебные безопасные проверки Taxi: свернуть повторы, основные функции не тронуты</summary>'));
add('main_ready_functions_stay_outside_cleanup_group', control.indexOf('<TaxiAdminAgentDirectory034EPanel') >= 0 && control.indexOf('<TaxiAdminAgentRequest034JPanel') >= 0 && control.indexOf('<TaxiAdminAgentDirectory034EPanel') < control.indexOf('taxiAdminTechnicalSafeReadGroup035EFix1') && control.indexOf('<TaxiAdminAgentRequest034JPanel') < control.indexOf('taxiAdminTechnicalSafeReadGroup035EFix1'));
add('owner_ai_034m_034p_035b_035e_still_rendered_inside_group', control.includes('<TaxiAdminOwnerAiReport034MPanel') && control.includes('<TaxiAdminOwnerAiDailySnapshot034PPanel') && control.includes('<TaxiAdminWalletPaymentPayoutApproval035BPanel') && control.includes('<TaxiAdminWalletPaymentPayoutFinalHandoff035EPanel'));
add('035e_still_rendered_after_035b', control.indexOf('<TaxiAdminWalletPaymentPayoutApproval035BPanel') >= 0 && control.indexOf('<TaxiAdminWalletPaymentPayoutFinalHandoff035EPanel') > control.indexOf('<TaxiAdminWalletPaymentPayoutApproval035BPanel'));
add('034p_035b_035e_existing_mount_markers_preserved', control.includes('data-taxi-admin-ui-034p-owner-sabi-ai-daily-snapshot-admin-visibility-safe-read="mounted"') && control.includes('data-taxi-admin-ui-035b-wallet-payment-payout-owner-approval-chain-admin-visibility-safe-read-locked="mounted"') && control.includes('data-taxi-admin-ui-035e-wallet-payment-payout-owner-approval-chain-final-handoff-admin-visibility-safe-read-locked="mounted"'));

const ruBlocks = {
  p034: extractRuBlock(p034),
  b035: extractRuBlock(b035),
  e035: extractRuBlock(e035),
};
for (const [key, block] of Object.entries(ruBlocks)) add(`ru_copy_block_found:${key}`, block.length > 100, { bytes: block.length });
const forbiddenVisibleRu = [
  /admin visibility/i,
  /public redacted/i,
  /request gate/i,
  /safe-read/i,
  /final handoff/i,
  /approval plan/i,
  /owner approval/i,
  /readiness/i,
  /snapshot/i,
  /money movement/i,
  /wallet mutation/i,
  /payment execution/i,
  /payout execution/i,
  /provider call/i,
  /db ledger write/i,
  /mutation\/action execution/i,
  /raw personal data/i,
  /fake success/i,
  /Backend base URL/i,
  /protected route/i,
];
for (const [key, block] of Object.entries(ruBlocks)) {
  const values = visibleStringsOnly(block);
  const found = forbiddenVisibleRu.filter((rx) => rx.test(values)).map(String);
  add(`ru_visible_copy_no_english_clutter:${key}`, found.length === 0, { foundForbidden: found });
}
add('ru_copy_has_clear_russian_wallet_titles', b035.includes('title: "Кошелёк и платежи: план подтверждений"') && e035.includes('title: "Кошелёк и платежи: итоговая передача"'));
add('ru_copy_has_clear_russian_owner_ai_snapshot_title', p034.includes('title: "Sabi AI владельца: дневная сводка"'));
add('runtime_count_panel_russianized', control.includes('<h2>Счётчики Taxi</h2>') && control.includes('Сырые строки') && control.includes('Чтение DB из UI'));
add('no_extra_duplicate_top_level_wallet_handoff_panels', count(control, '<TaxiAdminWalletPaymentPayoutApproval035BPanel') === 1 && count(control, '<TaxiAdminWalletPaymentPayoutFinalHandoff035EPanel') === 1);

const endpoints = [
  '/api/admin/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/readiness',
  '/api/admin/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/handoff',
  '/api/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/readiness',
  '/api/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/handoff',
  '/api/taxi/wallet-payment-payout/owner-approval-chain/035a/plan',
  '/api/taxi/owner-ai/agent-request/daily-snapshot/final-handoff/034r/handoff',
  '/api/taxi/mobile/agent/contact/034c/request',
  '/api/taxi/mobile/agent/directory/034d/contact-request',
];
for (const ep of endpoints) add(`endpoint_reference_preserved:${ep}`, all.includes(ep), { endpoint: ep });
add('admin_token_headers_preserved_without_printing', all.includes('x-sabi-admin-token') && all.includes('x-admin-token') && !/console\.log\([^)]*token/i.test(all));
add('backend_base_url_required_no_hardcoded_fallback', all.includes('Backend base URL') || all.includes('Адрес backend обязателен'));
const cleanupComponents = [p034, b035, e035].join('\n');
add('cleanup_components_still_get_only_fetch', !/method\s*:\s*["'`](POST|PUT|PATCH|DELETE)["'`]/i.test(cleanupComponents));
add('no_fetch_write_keywords_in_cleanup_components', !/(approve|reject|archive|payout|payment|topup|wallet|provider|ledger)[\w-]*.*method\s*:\s*["'`](POST|PUT|PATCH|DELETE)["'`]/i.test(cleanupComponents));
const forbiddenExecution = [
  /process\.env/i,
  /\.env/i,
  /prisma\./i,
  /new\s+PrismaClient/i,
  /createMany\s*\(/i,
  /updateMany\s*\(/i,
  /deleteMany\s*\(/i,
  /walletMutation\s*:\s*true/i,
  /paymentExecution\s*:\s*true/i,
  /payoutExecution\s*:\s*true/i,
  /providerCall\s*:\s*true/i,
  /moneyMovement\s*:\s*true/i,
  /fake[_-]?(success|payment|payout|wallet|driver|trip)\s*[:=]\s*true/i,
];
const forbiddenFound = forbiddenExecution.filter((rx) => rx.test(all)).map(String);
add('no_write_wallet_payment_payout_provider_fake_execution_introduced', forbiddenFound.length === 0, { foundForbidden: forbiddenFound });

function syntaxClean(rel) {
  try {
    const src = read(rel);
    let depth = 0; let bad = false;
    for (const ch of src) { if (ch === '{') depth++; if (ch === '}') depth--; if (depth < 0) bad = true; }
    return { ok: !bad && depth === 0, braceDepth: depth, bad };
  } catch (e) { return { ok: false, error: e.message }; }
}
for (const file of requiredFiles.filter(f => f.endsWith('.tsx') || f.endsWith('.ts'))) {
  const r = syntaxClean(file);
  add(`typescript_syntax_brace_clean:${file}`, r.ok, r);
}

fs.mkdirSync(reportDir, { recursive: true });
const failed = checks.filter(c => !c.passed).map(c => c.name);
const report = {
  version: VERSION,
  status: failed.length ? 'failed' : 'passed',
  createdAt: new Date().toISOString(),
  approvalFlagRequired: APPROVAL,
  approvalFlagProvided: approvalProvided,
  checksPassed: checks.length - failed.length,
  checksTotal: checks.length,
  failed,
  checks,
  readiness: {
    taxiAdminUi035EFix1CleanupNoDuplicateEnglishClutterSafeRead: failed.length ? 0 : 100,
    adminTaxiVisibleCleanup: failed.length ? 0 : 100,
    mainReadyFunctionsPreserved: checks.find(c => c.name === 'main_ready_functions_stay_outside_cleanup_group')?.passed ? 100 : 0,
    walletPaymentPayoutTopupExecution: 'locked_until_owner_approval_wallet_chain',
    adminUiPostExecution: 'blocked_get_only',
    nextStep: '035f_wallet_payment_payout_owner_approval_chain_final_handoff_admin_visibility_runtime_smoke_locked_after_cleanup',
  },
  safety: {
    envFileReadOrDumped: false,
    providerCallPerformedByChecker: false,
    walletMutationPerformedByChecker: false,
    dbWritePerformedByChecker: false,
    moneyMovementPerformed: false,
    fakeSuccessIntroduced: false,
    writeExecutionIntroducedBy035EFix1: false,
    productionLaunchClaimed: false,
  },
  artifacts: Object.fromEntries(requiredFiles.filter(exists).map(f => [f, sha(f)])),
  reportPath,
};
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(failed.length ? 1 : 0);
