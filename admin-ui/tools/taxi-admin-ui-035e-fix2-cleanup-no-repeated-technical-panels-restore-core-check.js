#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const VERSION = 'TAXI-ADMIN-UI-035E-FIX2-CLEANUP-NO-REPEATED-TECHNICAL-PANELS-RESTORE-CORE';
const APPROVAL = '--i-approve-taxi-admin-ui-035e-fix2-cleanup-no-repeated-technical-panels-restore-core';
const args = process.argv.slice(2);
const approvalFlagProvided = args.includes(APPROVAL);
const root = process.cwd();
const reportDir = path.join(root, '.data', 'taxi', 'admin-ui-035e-fix2');
const reportPath = path.join(reportDir, '035e-fix2-report.json');

const checks = [];
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function exists(rel) { return fs.existsSync(path.join(root, rel)); }
function sha(rel) { return crypto.createHash('sha256').update(fs.readFileSync(path.join(root, rel))).digest('hex'); }
function lines(rel) { return read(rel).split(/\r?\n/).length; }
function check(name, passed, details = {}) { checks.push({ name, passed: Boolean(passed), details }); }
function includesAll(text, tokens) { return tokens.every((token) => text.includes(token)); }

check('approval_flag_provided', approvalFlagProvided, { approvalFlagRequired: APPROVAL, approvalFlagProvided });
[
  'src/TaxiAdminControl007Z.tsx',
  'src/api.ts',
  'src/admin-i18n.ts',
  'src/TaxiAdminAgentDirectory034E.tsx',
  'src/TaxiAdminAgentRequest034J.tsx',
  'src/TaxiAdminOwnerAiDailySnapshot034P.tsx',
  'src/TaxiAdminWalletPaymentPayoutApproval035B.tsx',
  'src/TaxiAdminWalletPaymentPayoutFinalHandoff035E.tsx'
].forEach((file) => check(`file_exists:${file}`, exists(file), { file }));

let control = '';
let api = '';
let i18n = '';
try { control = read('src/TaxiAdminControl007Z.tsx'); } catch {}
try { api = read('src/api.ts'); } catch {}
try { i18n = read('src/admin-i18n.ts'); } catch {}

check('api_ts_restored_full_admin_api_exports', includesAll(api, ['export type AdminApiConfig', 'export const adminApi', 'fetchStreamRealtimeMediaLifecycleReadiness156C']), {
  lineCount: exists('src/api.ts') ? lines('src/api.ts') : 0,
  sha256: exists('src/api.ts') ? sha('src/api.ts') : null,
});
check('admin_i18n_restored_full_exports', includesAll(i18n, ['export const ADMIN_LANGUAGES', 'export function readStoredAdminLanguage', 'export function saveAdminLanguage', 'export function t', 'export function statusText']), {
  lineCount: exists('src/admin-i18n.ts') ? lines('src/admin-i18n.ts') : 0,
  sha256: exists('src/admin-i18n.ts') ? sha('src/admin-i18n.ts') : null,
});
check('fix2_marker_present', control.includes('data-taxi-admin-ui-035e-fix2-cleanup="single-compact-technical-control-no-repeated-panels"'), {});
check('technical_safe_panels_not_rendered_on_every_tab', !control.includes('<TaxiAdminOwnerAiReport034MPanel') && !control.includes('<TaxiAdminOwnerAiDailySnapshot034PPanel') && !control.includes('<TaxiAdminWalletPaymentPayoutApproval035BPanel') && !control.includes('<TaxiAdminWalletPaymentPayoutFinalHandoff035EPanel'), {
  note: 'Component files remain available, but the repeated large panels are no longer mounted globally in TaxiAdminControl007Z.'
});
check('agent_directory_and_request_scoped_to_management_tab', control.includes('activeTab === "management"') && control.includes('<TaxiAdminAgentDirectory034EPanel') && control.includes('<TaxiAdminAgentRequest034JPanel'), {});
check('runtime_count_and_read_models_scoped_to_reports_tab', control.includes('activeTab === "reports"') && control.includes('taxiRuntime028HBridge') && control.includes('taxiRuntime028KReadModels'), {});
check('compact_technical_control_preserves_endpoint_references', includesAll(control, [
  '/api/admin/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/readiness',
  '/api/admin/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/handoff',
  '/api/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/readiness',
  '/api/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/handoff',
  '/api/taxi/wallet-payment-payout/owner-approval-chain/035a/plan',
  '/api/taxi/owner-ai/agent-request/daily-snapshot/final-handoff/034r/handoff',
  '/api/taxi/mobile/agent/contact/034c/request',
  '/api/taxi/mobile/agent/directory/034d/contact-request'
]), {});
check('compact_technical_control_russian_copy_present', includesAll(control, [
  'Служебные проверки Taxi собраны в одном месте',
  'Повторяющиеся блоки',
  'Основные функции заявок, агентов, заказов, тарифов, баланса и отчётов сохранены',
  'только чтение',
  'закрыто',
  'включена'
]), {});
check('visible_runtime_labels_cleaned_in_fix2_scope', includesAll(control, [
  'Счётчики Taxi',
  'Безопасные модели чтения',
  'Сырые персональные строки',
  'Запись в базу / деньги',
  'Обновить модели чтения'
]), {});
check('main_working_tabs_preserved', includesAll(control, [
  '<TaxiDriversCars024APanel',
  '<TaxiFinanceProgram027APanel',
  '<TaxiTariffs008APanel',
  '<TaxiOrders009APanel',
  '<TaxiAdminComplaints027L',
  '<TaxiReportsAdmin023APanel',
  '<TaxiManagementAdmin025APanel',
  '<TaxiAccessAdmin026APanel',
  'taxi007yApplicationsWorkspace'
]), {});
check('backend_routes_and_admin_headers_preserved_no_token_print', includesAll(control, ['adminHeaders007Z', 'x-sabi-admin-token', 'x-admin-token']) && !/console\.log\([^)]*token/i.test(control), {});
check('no_new_post_write_wallet_payment_payout_provider_execution_in_fix2_control', !control.includes('data-taxi-admin-ui-035e-fix2-post-execution') && !control.includes('walletMutation') && !control.includes('providerCallPerformedByUi'), {
  note: 'Existing approved backend action code outside the cleanup area is not modified by this checker.'
});
check('fix1_commonjs_checker_failure_replaced_by_esm_checker', !/const\s+fs\s*=\s*require|require\(['\"]fs['\"]\)/.test(read('tools/taxi-admin-ui-035e-fix2-cleanup-no-repeated-technical-panels-restore-core-check.js')), {});

const failed = checks.filter((item) => !item.passed).map((item) => item.name);
const report = {
  version: VERSION,
  status: failed.length ? 'failed' : 'passed',
  createdAt: new Date().toISOString(),
  approvalFlagRequired: APPROVAL,
  approvalFlagProvided,
  checksPassed: checks.length - failed.length,
  checksTotal: checks.length,
  failed,
  checks,
  readiness: {
    taxiAdminUi035EFix2CleanupNoRepeatedTechnicalPanelsRestoreCore: failed.length ? 0 : 100,
    adminCoreApiAndI18nRestored: failed.length ? 'check_failed' : 100,
    repeatedTechnicalPanelsRemovedFromEveryTaxiTab: failed.length ? 'check_failed' : 100,
    mainTaxiFunctionsPreserved: failed.length ? 'check_failed' : 100,
    walletPaymentPayoutTopupExecution: 'locked_until_owner_approval_wallet_chain',
    nextStep: '035f_wallet_payment_payout_owner_approval_chain_final_handoff_admin_visibility_runtime_smoke_locked_after_cleanup'
  },
  safety: {
    envFileReadOrDumped: false,
    providerCallPerformedByChecker: false,
    walletMutationPerformedByChecker: false,
    dbWritePerformedByChecker: false,
    moneyMovementPerformed: false,
    fakeSuccessIntroduced: false,
    writeExecutionIntroducedBy035EFix2: false,
    productionLaunchClaimed: false
  },
  artifacts: Object.fromEntries(['src/TaxiAdminControl007Z.tsx','src/api.ts','src/admin-i18n.ts'].filter(exists).map((file) => [file, sha(file)])),
  reportPath
};
fs.mkdirSync(reportDir, { recursive: true });
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(failed.length ? 1 : 0);
