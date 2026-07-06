#!/usr/bin/env node
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ts = require('typescript');

const VERSION = 'TAXI-ADMIN-UI-034E-AGENT-DIRECTORY-CONTROL-CONNECT';
const APPROVAL = '--i-approve-taxi-admin-ui-034e-agent-directory-control-connect';
const root = process.cwd();
const requiredFiles = [
  'src/TaxiAdminControl007Z.tsx',
  'src/TaxiAdminAgentDirectory034E.tsx',
  'src/api.ts',
  'src/admin-i18n.ts',
];
const checks = [];
function add(name, passed, details = {}) { checks.push({ name, passed: Boolean(passed), details }); }
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function exists(rel) { return fs.existsSync(path.join(root, rel)); }
function sha(rel) { return crypto.createHash('sha256').update(fs.readFileSync(path.join(root, rel))).digest('hex'); }
function syntax(rel) {
  const file = path.join(root, rel);
  const source = fs.readFileSync(file, 'utf8');
  const out = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext }, reportDiagnostics: true, fileName: file });
  return (out.diagnostics || []).filter((d) => d.category === ts.DiagnosticCategory.Error).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'));
}

add('approval_flag_provided', process.argv.includes(APPROVAL), { approvalFlagRequired: APPROVAL, approvalFlagProvided: process.argv.includes(APPROVAL) });
for (const file of requiredFiles) add(`file_exists:${file}`, exists(file), { file });
const app = exists('src/TaxiAdminControl007Z.tsx') ? read('src/TaxiAdminControl007Z.tsx') : '';
const component = exists('src/TaxiAdminAgentDirectory034E.tsx') ? read('src/TaxiAdminAgentDirectory034E.tsx') : '';
add('marker_present:TAXI-ADMIN-UI-034E-AGENT-DIRECTORY-CONTROL-CONNECT', (app + component).includes(VERSION));
add('component_imported_in_taxi_admin_007z', app.includes('import { TaxiAdminAgentDirectory034EPanel } from "./TaxiAdminAgentDirectory034E";'));
add('component_rendered_in_taxi_admin_console', app.includes('<TaxiAdminAgentDirectory034EPanel language={language} config={config} setNotice={setNotice} />'));
add('root_section_has_034e_mounted_marker', app.includes('data-taxi-admin-ui-034e-agent-directory-control-connect="mounted"'));
const constants = [
  '/api/admin/taxi/agent-directory/034d/readiness',
  '/api/admin/taxi/agent-directory/034d/audit',
  '/api/taxi/mobile/agent/directory/034d/records',
  '/api/taxi/mobile/agent/contact/034c/contract',
  '/api/taxi/mobile/agent/directory/034d/owner-ai',
];
for (const endpoint of constants) add(`endpoint_reference_present:${endpoint}`, component.includes(endpoint), { endpoint });
add('admin_ui_034e_get_only_safe_read_policy_present', component.includes('admin_ui_get_only_safe_read_no_write_no_wallet_no_payment_no_payout_no_provider_no_fake_success'));
add('backend_base_url_required_no_hardcoded_fallback', component.includes('config.baseUrl || ""') && !component.includes('127.0.0.1') && !component.includes('178.154.210.119'));
add('uses_admin_token_headers', component.includes('x-sabi-admin-token') && component.includes('x-admin-token'));
add('uses_get_method_only_for_backend_fetch', component.includes('method: "GET"') && !component.includes('method: "POST"') && !component.includes('method: "PUT"') && !component.includes('method: "PATCH"') && !component.includes('method: "DELETE"'));
add('no_body_json_stringify_execution', !component.includes('JSON.stringify'));
const forbidden = ['walletMutation(', 'paymentIntent', 'payout(', 'topup(', 'providerCall(', 'dbWrite', 'prisma.', 'fakeSuccess: true', 'success: true,'];
const foundForbidden = forbidden.filter((token) => component.includes(token));
add('new_034e_component_no_write_wallet_payment_payout_provider_fake_execution', foundForbidden.length === 0, { foundForbidden });
add('money_gates_locked_visible', component.includes('data-taxi-admin-ui-034e-money-gates="locked"') && component.includes('Wallet/payment/payout/top-up: locked'));
add('owner_sabi_ai_visible', component.includes('Owner Sabi AI') && component.includes('report-only until Owner command'));
add('mobile_034b_bridge_visible', component.includes('Mobile 034B bridge') && component.includes('/api/taxi/mobile/agent/contact/034c/contract'));
add('admin_audit_visible', component.includes('Admin audit') && component.includes('/api/admin/taxi/agent-directory/034d/audit'));
add('no_raw_personal_data_visible', component.includes('Raw personal data: 0'));
add('copy_has_4_admin_locales', ['ru:', 'en:', 'uz:', 'zh:'].every((key) => component.includes(key)));
for (const file of requiredFiles.filter(exists)) add(`typescript_syntax_clean:${file}`, syntax(file).length === 0, { syntaxErrors: syntax(file) });
const failed = checks.filter((c) => !c.passed);
const artifacts = {};
for (const file of requiredFiles.filter(exists)) artifacts[file] = sha(file);
const report = {
  version: VERSION,
  status: failed.length ? 'failed' : 'passed',
  createdAt: new Date().toISOString(),
  approvalFlagRequired: APPROVAL,
  approvalFlagProvided: process.argv.includes(APPROVAL),
  checksPassed: checks.length - failed.length,
  checksTotal: checks.length,
  failed,
  checks,
  readiness: {
    taxiAdminUi034EAgentDirectoryControlConnect: failed.length ? 0 : 100,
    adminUiAgentDirectoryControl: failed.length ? 0 : 100,
    backend034DCompatibility: failed.length ? 'blocked' : 100,
    mobile034BVisibility: failed.length ? 'blocked' : 100,
    ownerSabiAiBoundaryVisibility: failed.length ? 'blocked' : 100,
    walletPaymentPayoutTopupExecution: 'locked_until_owner_approval_wallet_chain',
    nextStep: '034f_admin_backend_directory_smoke_safe_read',
  },
  safety: {
    envFileReadOrDumped: false,
    providerCallPerformedByChecker: false,
    walletMutationPerformedByChecker: false,
    dbWritePerformedByChecker: false,
    moneyMovementPerformed: false,
    fakeSuccessIntroduced: false,
    writeExecutionIntroducedBy034E: false,
    productionLaunchClaimed: false,
  },
  artifacts,
  reportPath: path.join(root, '.data', 'taxi', 'admin-ui-034e', '034e-report.json'),
};
const reportDir = path.join(root, '.data', 'taxi', 'admin-ui-034e');
fs.mkdirSync(reportDir, { recursive: true });
fs.writeFileSync(path.join(reportDir, '034e-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(failed.length ? 1 : 0);
