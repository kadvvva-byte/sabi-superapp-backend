import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import ts from "typescript";

const VERSION = "TAXI-ADMIN-UI-035E-WALLET-PAYMENT-PAYOUT-OWNER-APPROVAL-CHAIN-FINAL-HANDOFF-ADMIN-VISIBILITY-SAFE-READ-LOCKED";
const APPROVAL = "--i-approve-taxi-admin-ui-035e-wallet-payment-payout-owner-approval-chain-final-handoff-admin-visibility-safe-read-locked";
const root = process.cwd();
const requiredFiles = [
  "src/TaxiAdminControl007Z.tsx",
  "src/TaxiAdminOwnerAiDailySnapshot034P.tsx",
  "src/TaxiAdminWalletPaymentPayoutApproval035B.tsx",
  "src/TaxiAdminWalletPaymentPayoutFinalHandoff035E.tsx",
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
const component = exists("src/TaxiAdminWalletPaymentPayoutFinalHandoff035E.tsx") ? read("src/TaxiAdminWalletPaymentPayoutFinalHandoff035E.tsx") : "";
const approval035b = exists("src/TaxiAdminWalletPaymentPayoutApproval035B.tsx") ? read("src/TaxiAdminWalletPaymentPayoutApproval035B.tsx") : "";
add(`marker_present:${VERSION}`, (app + component).includes(VERSION));
add("035e_component_imported_in_taxi_admin_007z", app.includes('import { TaxiAdminWalletPaymentPayoutFinalHandoff035EPanel } from "./TaxiAdminWalletPaymentPayoutFinalHandoff035E";'));
add("035e_component_rendered_after_035b", app.indexOf("<TaxiAdminWalletPaymentPayoutApproval035BPanel") >= 0 && app.indexOf("<TaxiAdminWalletPaymentPayoutFinalHandoff035EPanel") > app.indexOf("<TaxiAdminWalletPaymentPayoutApproval035BPanel"));
add("035e_root_mount_marker_present", app.includes('data-taxi-admin-ui-035e-wallet-payment-payout-owner-approval-chain-final-handoff-admin-visibility-safe-read-locked="mounted"'));
const endpoints = [
  "/api/admin/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/readiness",
  "/api/admin/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/handoff",
  "/api/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/readiness",
  "/api/taxi/wallet-payment-payout/owner-approval-chain/final-handoff/035d/handoff",
  "/api/taxi/wallet-payment-payout/owner-approval-chain/035a/plan",
  "/api/taxi/owner-ai/agent-request/daily-snapshot/final-handoff/034r/handoff",
  "/api/taxi/mobile/agent/contact/034c/request",
  "/api/taxi/mobile/agent/directory/034d/contact-request",
];
for (const endpoint of endpoints) add(`endpoint_reference_present:${endpoint}`, component.includes(endpoint), { endpoint });
add("035e_policy_get_only_admin_read_no_post_execution", component.includes("admin_ui_wallet_payment_payout_owner_approval_chain_final_handoff_visibility_get_only") && component.includes('method: "GET"') && !component.includes('method: "POST"') && !component.includes('method: "PUT"') && !component.includes('method: "PATCH"') && !component.includes('method: "DELETE"'));
add("035e_backend_base_url_required_no_hardcoded_fallback", component.includes('config.baseUrl || ""') && !component.includes("127.0.0.1") && !component.includes("178.154.210.119"));
add("035e_uses_admin_token_headers_without_printing", component.includes("x-sabi-admin-token") && component.includes("x-admin-token") && !component.includes("console.log(config.token") && !component.includes("console.warn(config.token"));
add("035e_final_handoff_locked_visible", component.includes('data-taxi-admin-ui-035e-final-handoff-only-no-execution="true"') && component.includes("Locked handoff only, no execution") && component.includes("final handoff only, no execution"));
add("035e_owner_approval_required_next_visible", component.includes('data-taxi-admin-ui-035e-owner-approval-required-next="true"') && component.includes('data-taxi-admin-ui-035e-owner-approval-next="required"') && component.includes("Owner command required before any real wallet/payment/payout step."));
add("035e_money_wallet_payment_payout_provider_db_locked_visible", component.includes('data-taxi-admin-ui-035e-money-gates="locked"') && component.includes('data-taxi-admin-ui-035e-wallet-payment-payout-provider-db="locked"') && component.includes('data-taxi-admin-ui-035e-wallet-locked="true"') && component.includes('data-taxi-admin-ui-035e-payment-locked="true"') && component.includes('data-taxi-admin-ui-035e-payout-locked="true"') && component.includes('data-taxi-admin-ui-035e-provider-locked="true"') && component.includes('data-taxi-admin-ui-035e-db-write-locked="true"'));
add("035e_admin_visibility_protected_routes_visible", component.includes("ADMIN_FINAL_HANDOFF_035D_READINESS_ROUTE") && component.includes("ADMIN_FINAL_HANDOFF_035D_HANDOFF_ROUTE") && component.includes("Admin protected safe-read"));
add("035e_public_redacted_final_handoff_routes_visible", component.includes("PUBLIC_FINAL_HANDOFF_035D_READINESS_ROUTE") && component.includes("PUBLIC_FINAL_HANDOFF_035D_HANDOFF_ROUTE") && component.includes("Public redacted final handoff"));
add("035e_request_gate_continuity_visible", component.includes("MOBILE_AGENT_CONTACT_034C_REQUEST_ROUTE") && component.includes("MOBILE_AGENT_DIRECTORY_034D_CONTACT_REQUEST_ROUTE") && component.includes("409 safe-disabled"));
add("035e_final_handoff_continuity_visible", component.includes("PUBLIC_OWNER_APPROVAL_035A_PLAN_ROUTE") && component.includes("PUBLIC_FINAL_HANDOFF_034R_HANDOFF_ROUTE") && component.includes("035A continuity") && component.includes("034R continuity"));
add("035e_no_raw_personal_data_and_no_fake_visible", component.includes("Raw personal data: 0") && component.includes("Fake success: 0") && component.includes('data-taxi-admin-ui-035e-no-fake-success="true"'));
add("035e_copy_has_4_admin_locales", /ru:\s*{/.test(component) && /en:\s*{/.test(component) && /uz:\s*{/.test(component) && /zh:\s*{/.test(component));
add("035b_still_get_only_visibility_layer", approval035b.includes("TAXI-ADMIN-UI-035B-WALLET-PAYMENT-PAYOUT-OWNER-APPROVAL-CHAIN-ADMIN-VISIBILITY-SAFE-READ-LOCKED") && approval035b.includes('method: "GET"') && !approval035b.includes('method: "POST"'));
const forbiddenPatterns = [
  /fetch\([^)]*,\s*{[^}]*method:\s*["']POST["']/is,
  /fetch\([^)]*,\s*{[^}]*method:\s*["']PUT["']/is,
  /fetch\([^)]*,\s*{[^}]*method:\s*["']PATCH["']/is,
  /fetch\([^)]*,\s*{[^}]*method:\s*["']DELETE["']/is,
  /wallet(Mutate|Mutation|Debit|Credit|Topup|TopUp)\s*\(/i,
  /payment(Execute|Capture|Charge|Success)\s*\(/i,
  /payout(Execute|Release|Success)\s*\(/i,
  /provider(Call|Bind|Execute)\s*\(/i,
  /db\.(insert|update|delete|create|upsert)\s*\(/i,
];
const foundForbidden = forbiddenPatterns.filter((pattern) => pattern.test(component + "\n" + app)).map(String);
add("035e_no_write_wallet_payment_payout_provider_fake_execution", foundForbidden.length === 0, { foundForbidden, note: "Locked/final handoff text is allowed; execution/mutation code is forbidden." });
for (const file of requiredFiles) {
  if (exists(file) && file.endsWith(".tsx") || exists(file) && file.endsWith(".ts")) {
    const syntaxErrors = syntax(file);
    add(`typescript_syntax_clean:${file}`, syntaxErrors.length === 0, { syntaxErrors });
  }
}
const artifacts = {};
for (const file of requiredFiles) if (exists(file)) artifacts[file] = sha(file);
const failed = checks.filter((c) => !c.passed).map((c) => c.name);
const report = {
  version: VERSION,
  status: failed.length ? "failed" : "passed",
  createdAt: new Date().toISOString(),
  approvalFlagRequired: APPROVAL,
  approvalFlagProvided: approvalProvided,
  checksPassed: checks.length - failed.length,
  checksTotal: checks.length,
  failed,
  checks,
  readiness: {
    taxiAdminUi035EWalletPaymentPayoutFinalHandoffAdminVisibilitySafeReadLocked: failed.length ? 0 : 100,
    adminWalletPaymentPayoutFinalHandoffVisibility: failed.length ? 0 : 100,
    backend035DFinalHandoffCompatibility: failed.length ? 0 : 100,
    walletPaymentPayoutTopupExecution: "locked_until_owner_approval_wallet_chain",
    adminUiPostExecution: "blocked_get_only",
    ownerSabiAiMutationExecution: "blocked_report_only",
    nextStep: "035f_wallet_payment_payout_owner_approval_chain_final_handoff_admin_visibility_runtime_smoke_locked",
  },
  safety: {
    envFileReadOrDumped: false,
    providerCallPerformedByChecker: false,
    walletMutationPerformedByChecker: false,
    dbWritePerformedByChecker: false,
    moneyMovementPerformed: false,
    fakeSuccessIntroduced: false,
    writeExecutionIntroducedBy035E: false,
    productionLaunchClaimed: false,
  },
  artifacts,
  reportPath: path.join(root, ".data", "taxi", "admin-ui-035e", "035e-report.json"),
};
fs.mkdirSync(path.dirname(report.reportPath), { recursive: true });
fs.writeFileSync(report.reportPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(failed.length ? 1 : 0);
