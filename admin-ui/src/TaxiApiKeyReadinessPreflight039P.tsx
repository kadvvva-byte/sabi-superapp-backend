import React from 'react';

export const TAXI_API_KEY_READINESS_PREFLIGHT_039P_ADMIN_PANEL_READY = 'TAXI_API_KEY_READINESS_PREFLIGHT_039P_ADMIN_PANEL_READY' as const;

export const taxiApiKeyReadinessPreflight039PAdminPanel = Object.freeze({
  marker: TAXI_API_KEY_READINESS_PREFLIGHT_039P_ADMIN_PANEL_READY,
  scope: 'admin_read_only_api_key_readiness_preflight_no_secrets_no_execution',
  taxiUsesMainGlobalWallet: true,
  standaloneTaxiWalletAllowed: false,
  rideFareCommissionBps: 0,
  visaCashbackBps: 200,
  apiKeyReadinessPreflightReady: true,
  providerApiKeySlotReady: true,
  apiKeyValueAcceptedByThisStage: false,
  exactOwnerApprovalRequiredBeforeApiKeyIntake: true,
  exactOwnerApprovalRequiredBeforeMoneyMovement: true,
  envReadOrDumped: false,
  secretValuesReadOrPrinted: false,
  moneyMovementPerformed: false,
});

export default function TaxiApiKeyReadinessPreflight039P(): React.ReactElement {
  return (
    <section data-testid="taxi-api-key-readiness-preflight-039p">
      <h2>Taxi 039P — API key readiness preflight</h2>
      <p>Main/global Wallet only. Standalone Taxi Wallet is blocked.</p>
      <p>API key slot is prepared, but no API key value is accepted, read, printed, or stored in this stage.</p>
      <p>Direct fare commission: 0%. Visa cashback: 2%.</p>
      <p>DB write, wallet mutation, money movement, payment, payout, provider call, and production launch are blocked.</p>
    </section>
  );
}
