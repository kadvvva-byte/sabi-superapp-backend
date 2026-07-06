export const TAXI_API_KEY_READINESS_PREFLIGHT_039P_VERSION = 'TAXI-039P-API-KEY-READINESS-PREFLIGHT-NO-SECRETS-NO-EXECUTION-CHECK' as const;

export const TAXI_API_KEY_READINESS_PREFLIGHT_039P_ENDPOINTS = Object.freeze({
  publicReadiness: '/api/taxi/wallet-finance/api-key-readiness-preflight/039p/readiness',
  publicSummary: '/api/taxi/wallet-finance/api-key-readiness-preflight/039p/summary',
  adminReadiness: '/api/admin/taxi/wallet-finance/api-key-readiness-preflight/039p/readiness',
  adminSummary: '/api/admin/taxi/wallet-finance/api-key-readiness-preflight/039p/summary',
} as const);

export const TAXI_API_KEY_READINESS_PREFLIGHT_039P_NEXT_STEP = '039Q_owner_filled_api_key_secret_reference_intake_requires_separate_exact_owner_approval' as const;
export const TAXI_API_KEY_READINESS_PREFLIGHT_039P_REQUIRED_OWNER_APPROVAL = 'I approve TAXI-039P API key readiness preflight no secrets no execution, no standalone Taxi wallet, direct fare 0 percent commission, Visa 2 percent cashback, API key not provided, no env read, no secret read, no DB migrate, no DB push, no DB write, no wallet mutation, no money movement, no payment, no payout, no provider call, no production launch' as const;
