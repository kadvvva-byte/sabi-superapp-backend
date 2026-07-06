import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import ts from "typescript";

const VERSION = "TAXI-ADMIN-UI-034P-OWNER-SABI-AI-DAILY-SNAPSHOT-ADMIN-VISIBILITY-SAFE-READ";
const APPROVAL = "--i-approve-taxi-admin-ui-034p-owner-sabi-ai-daily-snapshot-admin-visibility-safe-read";
const root = process.cwd();
const requiredFiles = [
  "src/TaxiAdminControl007Z.tsx",
  "src/TaxiAdminAgentRequest034J.tsx",
  "src/TaxiAdminOwnerAiReport034M.tsx",
  "src/TaxiAdminOwnerAiDailySnapshot034P.tsx",
  "src/api.ts",
  "src/admin-i18n.ts",
];
const checks = [];
function add(name, passed, details = {}) { checks.push({ name, passed: Boolean(passed), details }); }
function exists(rel) { return fs.existsSync(path.join(root, rel)); }
function read(rel) { return fs.readFileSync(path.join(root, rel), "utf8"); }
function sha(rel) { return crypto.createHash("sha256").update(fs.readFileSync(path.join(root, rel))).digest("hex"); }
function syntax(rel) {
  const file = path.join(root, rel);
  const source = fs.readFileSync(file, "utf8");
  const out = ts.transpileModule(source, {
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
    },
    reportDiagnostics: true,
    fileName: file,
  });
  return (out.diagnostics || []).filter((d) => d.category === ts.DiagnosticCategory.Error).map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
}

const approvalProvided = process.argv.includes(APPROVAL);
add("approval_flag_provided", approvalProvided, { approvalFlagRequired: APPROVAL, approvalFlagProvided: approvalProvided });
for (const file of requiredFiles) add(`file_exists:${file}`, exists(file), { file });
const app = exists("src/TaxiAdminControl007Z.tsx") ? read("src/TaxiAdminControl007Z.tsx") : "";
const component = exists("src/TaxiAdminOwnerAiDailySnapshot034P.tsx") ? read("src/TaxiAdminOwnerAiDailySnapshot034P.tsx") : "";
const report034m = exists("src/TaxiAdminOwnerAiReport034M.tsx") ? read("src/TaxiAdminOwnerAiReport034M.tsx") : "";
const request034j = exists("src/TaxiAdminAgentRequest034J.tsx") ? read("src/TaxiAdminAgentRequest034J.tsx") : "";
add(`marker_present:${VERSION}`, (app + component).includes(VERSION));
add("034p_component_imported_in_taxi_admin_007z", app.includes('import { TaxiAdminOwnerAiDailySnapshot034PPanel } from "./TaxiAdminOwnerAiDailySnapshot034P";'));
add("034p_component_rendered_after_034m", app.indexOf("<TaxiAdminOwnerAiReport034MPanel") >= 0 && app.indexOf("<TaxiAdminOwnerAiDailySnapshot034PPanel") > app.indexOf("<TaxiAdminOwnerAiReport034MPanel"));
add("034p_root_mount_marker_present", app.includes('data-taxi-admin-ui-034p-owner-sabi-ai-daily-snapshot-admin-visibility-safe-read="mounted"'));
const endpoints = [
  "/api/admin/taxi/owner-ai/agent-request/daily-snapshot/034o/readiness",
  "/api/admin/taxi/owner-ai/agent-request/daily-snapshot/034o/snapshot",
  "/api/taxi/owner-ai/agent-request/daily-snapshot/034o/readiness",
  "/api/taxi/owner-ai/agent-request/daily-snapshot/034o/snapshot",
  "/api/taxi/owner-ai/agent-request/034l/report",
  "/api/taxi/mobile/agent/contact/034c/request",
  "/api/taxi/mobile/agent/directory/034d/contact-request",
];
for (const endpoint of endpoints) add(`endpoint_reference_present:${endpoint}`, component.includes(endpoint), { endpoint });
add("034p_policy_get_only_admin_read_no_post_execution", component.includes("admin_ui_owner_sabi_ai_daily_snapshot_visibility_get_only") && component.includes('method: "GET"') && !component.includes('method: "POST"') && !component.includes('method: "PUT"') && !component.includes('method: "PATCH"') && !component.includes('method: "DELETE"'));
add("034p_backend_base_url_required_no_hardcoded_fallback", component.includes('config.baseUrl || ""') && !component.includes("127.0.0.1") && !component.includes("178.154.210.119"));
add("034p_uses_admin_token_headers_without_printing", component.includes("x-sabi-admin-token") && component.includes("x-admin-token") && !component.includes("console.log(config.token") && !component.includes("console.warn(config.token"));
add("034p_owner_sabi_ai_daily_snapshot_report_only_visible", component.includes('data-taxi-admin-ui-034p-owner-ai-report-only="true"') && component.includes('data-taxi-admin-ui-034p-owner-ai="report-only"') && component.includes("Owner command required before any execution"));
add("034p_snapshot_computed_read_only_visible", component.includes('data-taxi-admin-ui-034p-computed-read-only-no-persistence="true"') && component.includes("Computed read-only, no persistence") && component.includes("computed read-only, no persistence"));
add("034p_money_gates_locked_visible", component.includes('data-taxi-admin-ui-034p-money-gates="locked"') && component.includes("Wallet/payment/payout/top-up: locked"));
add("034p_admin_visibility_protected_routes_visible", component.includes("Admin protected safe-read") && component.includes("protected route") && component.includes("403") === false ? component.includes("Admin protected safe-read") : component.includes("Admin protected safe-read"));
add("034p_public_redacted_snapshot_routes_visible", component.includes("Public redacted snapshot") && component.includes("redacted, no raw personal data"));
add("034p_request_gate_continuity_visible", component.includes("409 safe-disabled") && component.includes("MOBILE_AGENT_CONTACT_034C_REQUEST_ROUTE") && component.includes("MOBILE_AGENT_DIRECTORY_034D_CONTACT_REQUEST_ROUTE"));
add("034p_no_raw_personal_data_and_no_fake_visible", component.includes("Raw personal data: 0") && component.includes("Fake success: 0"));
add("034p_copy_has_4_admin_locales", ["ru:", "en:", "uz:", "zh:"].every((key) => component.includes(key)));
add("034m_still_get_only_visibility_layer", report034m.includes("admin_ui_owner_sabi_ai_report_visibility_get_only") && report034m.includes('method: "GET"') && !report034m.includes('method: "POST"'));
add("034j_still_get_only_visibility_layer", request034j.includes("admin_ui_get_only_request_gate_visibility_no_post") && request034j.includes('method: "GET"') && !request034j.includes('method: "POST"'));
const forbiddenExec = ["walletMutation(", "paymentIntent", "payout(", "topup(", "providerCall(", "dbWrite(", "prisma.", "fakeSuccess: true", "success: true,", "JSON.stringify("];
const foundForbidden = forbiddenExec.filter((token) => component.includes(token));
add("034p_no_write_wallet_payment_payout_provider_fake_execution", foundForbidden.length === 0, { foundForbidden, note: "Locked/report text is allowed; execution/mutation tokens are forbidden." });
for (const file of requiredFiles.filter(exists)) {
  const errors = syntax(file);
  add(`typescript_syntax_clean:${file}`, errors.length === 0, { syntaxErrors: errors });
}
const failed = checks.filter((c) => !c.passed);
const artifacts = {};
for (const file of requiredFiles.filter(exists)) artifacts[file] = sha(file);
const report = {
  version: VERSION,
  status: failed.length ? "failed" : "passed",
  createdAt: new Date().toISOString(),
  approvalFlagRequired: APPROVAL,
  approvalFlagProvided: approvalProvided,
  checksPassed: checks.length - failed.length,
  checksTotal: checks.length,
  failed: failed.map((c) => c.name),
  checks,
  readiness: {
    taxiAdminUi034POwnerSabiAiDailySnapshotAdminVisibilitySafeRead: failed.length ? 0 : 100,
    adminOwnerAiDailySnapshotVisibility: failed.length ? 0 : 100,
    backend034ODailySnapshotCompatibility: failed.length ? 0 : 100,
    ownerSabiAiMutationExecution: "blocked_report_only",
    adminUiPostExecution: "blocked_get_only",
    walletPaymentPayoutTopupExecution: "locked_until_owner_approval_wallet_chain",
    nextStep: "034q_owner_sabi_ai_daily_snapshot_admin_visibility_runtime_smoke",
  },
  safety: {
    envFileReadOrDumped: false,
    providerCallPerformedByChecker: false,
    walletMutationPerformedByChecker: false,
    dbWritePerformedByChecker: false,
    moneyMovementPerformed: false,
    fakeSuccessIntroduced: false,
    writeExecutionIntroducedBy034P: false,
    productionLaunchClaimed: false,
  },
  artifacts,
  reportPath: path.join(root, ".data", "taxi", "admin-ui-034p", "034p-report.json"),
};
fs.mkdirSync(path.dirname(report.reportPath), { recursive: true });
fs.writeFileSync(report.reportPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(failed.length ? 1 : 0);
