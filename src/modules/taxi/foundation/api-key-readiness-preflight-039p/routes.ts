import type { Request, Response, Router } from 'express';
import {
  getTaxiApiKeyReadinessPreflight039P,
  getTaxiApiKeyReadinessPreflightReadiness039P,
} from './service';

export type TaxiApiKeyReadinessPreflightRouteDeps039P = Readonly<{
  requireAdminToken: (req: Request, res: Response) => boolean;
}>;

function noStore039P(res: Response): void {
  res.setHeader('cache-control', 'no-store');
  res.setHeader('x-sabi-api-key-readiness-preflight', 'locked');
  res.setHeader('x-sabi-api-key-value-accepted', 'blocked');
  res.setHeader('x-sabi-standalone-taxi-wallet', 'blocked');
  res.setHeader('x-sabi-taxi-commission-bps', '0');
  res.setHeader('x-sabi-visa-cashback-bps', '200');
  res.setHeader('x-sabi-money-movement', 'blocked');
  res.setHeader('x-sabi-wallet-mutation', 'blocked');
  res.setHeader('x-sabi-payment-execution', 'blocked');
  res.setHeader('x-sabi-payout-execution', 'blocked');
  res.setHeader('x-sabi-db-write', 'blocked');
  res.setHeader('x-sabi-provider-call', 'blocked');
  res.setHeader('x-sabi-production-launch', 'blocked');
  res.setHeader('x-sabi-owner-sabi-ai-autonomous-execution', 'blocked');
}

function ok039P(res: Response, data: Record<string, unknown>): void {
  noStore039P(res);
  res.json({ ok: true, ...data });
}

export function registerTaxiApiKeyReadinessPreflight039PRoutes(
  router: Router,
  deps: TaxiApiKeyReadinessPreflightRouteDeps039P,
): void {
  router.get('/api/taxi/wallet-finance/api-key-readiness-preflight/039p/readiness', (_req, res) => {
    ok039P(res, { readiness: getTaxiApiKeyReadinessPreflightReadiness039P() });
  });

  router.get('/api/taxi/wallet-finance/api-key-readiness-preflight/039p/summary', (_req, res) => {
    ok039P(res, {
      readiness: getTaxiApiKeyReadinessPreflightReadiness039P(),
      preflight: getTaxiApiKeyReadinessPreflight039P(),
    });
  });

  router.get('/api/admin/taxi/wallet-finance/api-key-readiness-preflight/039p/readiness', (req, res) => {
    if (!deps.requireAdminToken(req, res)) return;
    ok039P(res, { readiness: getTaxiApiKeyReadinessPreflightReadiness039P() });
  });

  router.get('/api/admin/taxi/wallet-finance/api-key-readiness-preflight/039p/summary', (req, res) => {
    if (!deps.requireAdminToken(req, res)) return;
    ok039P(res, {
      readiness: getTaxiApiKeyReadinessPreflightReadiness039P(),
      preflight: getTaxiApiKeyReadinessPreflight039P(),
    });
  });
}
