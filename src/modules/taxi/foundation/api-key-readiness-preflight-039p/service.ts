import {
  TAXI_API_KEY_READINESS_PREFLIGHT_039P_NEXT_STEP,
  TAXI_API_KEY_READINESS_PREFLIGHT_039P_VERSION,
} from './constants';
import type {
  TaxiApiKeyReadinessPreflight039P,
  TaxiApiKeyReadinessPreflightReadiness039P,
  TaxiApiKeyReadinessPreflightSafety039P,
} from './types';

export function getTaxiApiKeyReadinessPreflightSafety039P(): TaxiApiKeyReadinessPreflightSafety039P {
  return Object.freeze({
    standaloneTaxiWalletCreated: false,
    apiKeyValueProvidedToThisStage: false,
    apiKeyValueAcceptedByThisStage: false,
    apiKeyStorageWritePerformed: false,
    envFileReadOrDumped: false,
    secretValuesReadOrPrinted: false,
    dbWritePerformed: false,
    prismaMigratePerformed: false,
    prismaDbPushPerformed: false,
    walletMutationPerformed: false,
    moneyMovementPerformed: false,
    paymentExecutionPerformed: false,
    payoutExecutionPerformed: false,
    providerCallPerformed: false,
    fakeSuccessIntroduced: false,
    productionLaunchClaimed: false,
    ownerSabiAiAutonomousExecutionPerformed: false,
  });
}

export function getTaxiApiKeyReadinessPreflightReadiness039P(): TaxiApiKeyReadinessPreflightReadiness039P {
  return Object.freeze({
    version: TAXI_API_KEY_READINESS_PREFLIGHT_039P_VERSION,
    status: 'ready_api_key_readiness_preflight_no_secrets_no_execution',
    taxi039PApiKeyReadinessPreflightNoSecretsNoExecution: 100,
    taxi039ORealMoneyMovementExecutionApprovalEvidenceLockedNoExecution: 100,
    taxi039NRealMoneyMovementApprovalRequestLockedNoExecution: 100,
    taxi039MRealWalletExecutionLockedGateNoMoneyMovement: 100,
    taxiUsesMainGlobalWallet: true,
    standaloneTaxiWalletAllowed: false,
    rideFareCommissionBps: 0,
    visaCashbackBps: 200,
    apiKeyReadinessPreflightReady: true,
    providerApiKeySlotReady: true,
    apiKeyValueAcceptedByThisStage: false,
    exactOwnerApprovalRequiredBeforeApiKeyIntake: true,
    exactOwnerApprovalRequiredBeforeMoneyMovement: true,
    taxiRealWalletFinanceClosurePath: 99,
    taxiBackendFoundationSafeRead: 99,
    taxiAdminUiFunctional: 99,
    taxiMobileUnifiedOrganismUi: 100,
    taxiOwnerSabiAiControl: 100,
    taxiRealWalletPaymentPayoutProviderDbExecution: '0_locked_until_separate_exact_owner_approval_and_verified_provider_wallet_runtime',
    taxiFullProductionReadiness: 99,
  });
}

export function getTaxiApiKeyReadinessPreflight039P(): TaxiApiKeyReadinessPreflight039P {
  return Object.freeze({
    version: TAXI_API_KEY_READINESS_PREFLIGHT_039P_VERSION,
    status: 'api_key_readiness_preflight_no_secrets_no_execution',
    mode: 'api_key_readiness_preflight_no_secrets_no_execution',
    taxiMustNotHaveStandaloneWallet: true,
    taxiUsesMainGlobalWallet: true,
    rideFareDirectNoCommission: true,
    commissionBps: 0,
    visaCardCashbackPercent: 2,
    visaCardCashbackBps: 200,
    cashbackPostedThroughMainWalletLedger: true,
    ownerSabiAiReportReady: true,
    dailyPrivateFinanceRiskReportRequired: true,
    urgentRiskReportRequired: true,
    reportOnlyNoAutonomousExecution: true,
    apiKeyReadinessPreflightReady: true,
    providerApiKeySlotReady: true,
    exactOwnerApprovalRequiredBeforeApiKeyIntake: true,
    exactOwnerApprovalRequiredBeforeMoneyMovement: true,
    finalProviderBindingLockedUntilSeparateOwnerApproval: true,
    finalMoneyMovementLockedUntilSeparateOwnerApproval: true,
    blockedExecutionTargets: Object.freeze([
      'api_key_value_collection',
      'secret_reference_persistence',
      'provider_binding',
      'direct_fare_payment_capture',
      'visa_cashback_ledger_credit',
      'wallet_transfer',
      'wallet_credit_debit',
      'provider_payment_call',
      'payout_execution',
      'db_write_runtime_mutation',
      'production_launch',
    ] as const),
    globalWalletCorePorts: Object.freeze([
      'wallet-payment-execution.port.ts',
      'wallet-transfer-execution.port.ts',
      'unified-transaction-history.port.ts',
    ] as const),
    linkedTaxiFinanceModels: Object.freeze([
      'TaxiTripDirectFarePayment',
      'TaxiVisaCashbackLedgerReference',
      'TaxiFinanceAuditEvidence',
      'TaxiDriverBalanceTopUp',
      'TaxiAgentBalanceCredit',
      'TaxiTripPaymentMethodSnapshot',
      'TaxiOwnerFinanceApprovalRecord',
    ] as const),
    forbiddenStandaloneTaxiWalletModels: Object.freeze([
      'TaxiWalletAccount',
      'TaxiWalletLedgerEntry',
      'TaxiAgentWalletLink',
      'TaxiDriverWalletLink',
    ] as const),
    safety: getTaxiApiKeyReadinessPreflightSafety039P(),
    nextStep: TAXI_API_KEY_READINESS_PREFLIGHT_039P_NEXT_STEP,
  });
}
