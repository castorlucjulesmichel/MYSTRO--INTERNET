# Provider integration checklist

MYSTRO must not advertise a plan as purchasable until its provider integration is approved and tested.

## Connectivity
- Obtain a reseller/wholesale agreement from each provider.
- Confirm country, operator, roaming and device compatibility coverage.
- Obtain API documentation, sandbox credentials and production approval.
- Implement server-side provider adapters; keep secrets out of browser code.
- Sync provider catalogue and prices; store provider plan IDs.
- Confirm top-up recipient requirements for each operator.
- Confirm eSIM delivery, QR/profile installation and supported device rules.
- Verify activation webhooks or poll provider status before showing "Active".
- Add idempotency, retries, reconciliation and manual-review handling.

## Payments
- Complete merchant onboarding separately for each payment method and country.
- Verify payment status using signed server-to-server webhooks or provider verification APIs.
- Never trust a browser redirect, screenshot or client-submitted "paid" flag.
- Match amount, currency, order ID and provider reference before fulfilling.
- Implement refunds, disputes, duplicate-payment handling and audit logs.

## Device support
- eSIM requires a compatible device and carrier-unlocked status where applicable.
- Existing-SIM top-up requires a supported operator, eligible number and supported bundle.
- A physical SIM requires inventory, shipping, identity/customs checks where applicable.
- Do not claim universal coverage: show live availability by destination and plan.

## Launch gates
- Legal review of reseller obligations and telecom rules in target markets.
- Privacy policy, terms, refund policy and customer support process.
- Security review, webhook signature verification and penetration testing.
- End-to-end tests using provider and payment sandboxes.
