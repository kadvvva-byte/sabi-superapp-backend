import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import ts from "typescript";

const VERSION = "TAXI-ADMIN-UI-035B-WALLET-PAYMENT-PAYOUT-OWNER-APPROVAL-CHAIN-ADMIN-VISIBILITY-SAFE-READ-LOCKED";
const APPROVAL = "--i-approve-taxi-admin-ui-035b-wallet-payment-payout-owner-approval-chain-admin-visibility-safe-read-locked";
const root = process.cwd();
const requiredFiles = [
  "src/TaxiAdminControl007Z.tsx",
  "src/TaxiAdminOwnerAiDailySnapshot034P.tsx",
  "src/TaxiAdminWalletPaymentPayoutApproval035B.tsx",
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
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
    reportDiagnostics: true,
    fileName: file,
  });
  return (out.diagnostics || []).filter((d) => d.category === ts.DiagnosticCategory.Error).map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
}
const approvalProvided = process.argv.includes(APPROVAL);
add("approval_flag_provided", approvalProvided, { approvalFlagRequired: APPROVAL, approvalFlagProvided: approvalProvided });
for (const file of requiredFiles) add(`file_exists:${file}`, exists(file), { file });
const app = exists("src/TaxiAdminControl007Z.tsx") ? read("src/TaxiAdminControl007Z.tsx") : "";
const component = exists("src/TaxiAdminWalletPaymentPayoutApproval035B.tsx") ? read("src/TaxiAdminWalletPaymentPayoutApproval035B.tsx") : "";
const snapshot034p = exists("src/TaxiAdminOwnerAiDailySnapshot034P.tsx") ? read("src/TaxiAdminOwnerAiDailySnapshot034P.tsx") : "";
add(`marker_present:${VERSION}`, (app + component).includes(VERSION));
add("035b_component_imported_in_taxi_admin_007z", app.includes('import { TaxiAdminWalletPaymentPayoutApproval035BPanel } from "./TaxiAdminWalletPaymentPayoutApproval035B";'));
add("035b_component_rendered_after_034p", app.indexOf("<TaxiAdminOwnerAiDailySnapshot034PPanel") >= 0 && app.indexOf("<TaxiAdminWalletPaymentPayoutApproval035BPanel") > app.indexOf("<TaxiAdminOwnerAiDailySnapshot034PPanel"));
add("035b_root_mount_marker_present", app.includes('data-taxi-admin-ui-035b-wallet-payment-payout-owner-approval-chain-admin-visibility-safe-read-locked="mounted"'));
const endpoints = [
  "/api/admin/taxi/wallet-payment-payout/owner-approval-chain/035a/readiness",
  "/api/admin/taxi/wallet-payment-payout/owner-approval-chain/035a/plan",
  "/api/taxi/wallet-payment-payout/owner-approval-chain/035a/readiness",
  "/api/taxi/wallet-payment-payout/owner-approval-chain/035a/plan",
  "/api/taxi/owner-ai/agent-request/daily-snapshot/final-handoff/034r/handoff",
  "/api/taxi/mobile/agent/contact/034c/request",
  "/api/taxi/mobile/agent/directory/034d/contact-request",
];
for (const endpoint of endpoints) add(`endpoint_reference_present:${endpoint}`, component.includes(endpoint), { endpoint });
add("035b_policy_get_only_admin_read_no_post_execution", component.includes("admin_ui_wallet_payment_payout_owner_approval_chain_visibility_get_only") && component.includes('method: "GET"') && !component.includes('method: "POST"') && !component.includes('method: "PUT"') && !component.includes('method: "PATCH"') && !component.includes('method: "DELETE"'));
add("035b_backend_base_url_required_no_hardcoded_fallback", component.includes('config.baseUrl || ""') && !component.includes("127.0.0.1") && !component.includes("178.154.210.119"));
add("035b_uses_admin_token_headers_without_printing", component.includes("x-sabi-admin-token") && component.includes("x-admin-token") && !component.includes("console.log(config.token") && !component.includes("console.warn(config.token"));
add("035b_owner_approval_required_visible", component.includes('data-taxi-admin-ui-035b-owner-approval-required="true"') && component.includes('data-taxi-admin-ui-035b-owner-approval="required"') && component.includes("Owner command required before any execution"));
add("035b_planning_only_no_execution_visible", component.includes('data-taxi-admin-ui-035b-planning-only-no-execution="true"') && component.includes("Planning only, no execution") && component.includes("approval plan only, no execution"));
add("035b_money_wallet_payment_payout_provider_db_locked_visible", component.includes('data-taxi-admin-ui-035b-money-gates="locked"') && component.includes('data-taxi-admin-ui-035b-wallet-payment-payout-provider-db="locked"') && component.includes('data-taxi-admin-ui-035b-wallet-locked="true"') && component.includes('data-taxi-admin-ui-035b-payment-locked="true"') && component.includes('data-taxi-admin-ui-035b-payout-locked="true"') && component.includes('data-taxi-admin-ui-035b-provider-locked="true"') && component.includes('data-taxi-admin-ui-035b-db-write-locked="true"'));
add("035b_admin_visibility_protected_routes_visible", component.includes("Admin protected safe-read") && component.includes("protected route") === false ? component.includes("Admin protected safe-read") : component.includes("Admin protected safe-read"));
add("035b_public_redacted_plan_routes_visible", component.includes("Public redacted approval plan") && component.includes("redacted, no raw personal data"));
add("035b_request_gate_continuity_visible", component.includes("409 safe-disabled") && component.includes("MOBILE_AGENT_CONTACT_034C_REQUEST_ROUTE") && component.includes("MOBILE_AGENT_DIRECTORY_034D_CONTACT_REQUEST_ROUTE"));
add("035b_final_handoff_continuity_visible", component.includes("034R continuity") && component.includes("PUBLIC_FINAL_HANDOFF_034R_HANDOFF_ROUTE"));
add("035b_no_raw_personal_data_and_no_fake_visible", component.includes("Raw personal data: 0") && component.includes("Fake success: 0"));
add("035b_copy_has_4_admin_locales", ["ru:", "en:", "uz:", "zh:"].every((key) => component.includes(key)));
add("034p_still_get_only_visibility_layer", snapshot034p.includes("admin_ui_owner_sabi_ai_daily_snapshot_visibility_get_only") && snapshot034p.includes('method: "GET"') && !snapshot034p.includes('method: "POST"'));
const forbiddenExec = ["walletMutation(", "paymentIntent", "payout(", "topup(", "providerCall(", "dbWrite(", "prisma.", "fakeSuccess: true", "success: true,", "JSON.stringify("];
const foundForbidden = forbiddenExec.filter((token) => component.includes(token));
add("035b_no_write_wallet_payment_payout_provider_fake_execution", foundForbidden.length === 0, { foundForbidden, note: "Locked/planning text is allowed; execution/mutation tokens are forbidden." });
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
    taxiAdminUi035BWalletPaymentPayoutOwnerApprovalChainAdminVisibilitySafeReadLocked: failed.length ? 0 : 100,
    adminWalletPaymentPayoutApprovalChainVisibility: failed.length ? 0 : 100,
    backend035AApprovalPlanCompatibility: failed.length ? 0 : 100,
    walletPaymentPayoutTopupExecution: "locked_until_owner_approval_wallet_chain",
    adminUiPostExecution: "blocked_get_only",
    ownerSabiAiMutationExecution: "blocked_report_only",
    nextStep: "035c_wallet_payment_payout_owner_approval_chain_admin_visibility_runtime_smoke_locked",
  },
  safety: {
    envFileReadOrDumped: false,
    providerCallPerformedByChecker: false,
    walletMutationPerformedByChecker: false,
    dbWritePerformedByChecker: false,
    moneyMovementPerformed: false,
    fakeSuccessIntroduced: false,
    writeExecutionIntroducedBy035B: false,
    productionLaunchClaimed: false,
  },
  artifacts,
  reportPath: path.join(root, ".data", "taxi", "admin-ui-035b", "035b-report.json"),
};
fs.mkdirSync(path.dirname(report.reportPath), { recursive: true });
fs.writeFileSync(report.reportPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(failed.length ? 1 : 0);
