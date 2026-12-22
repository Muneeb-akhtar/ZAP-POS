# ZAP POS API (for other software)

Part of the Brand plan. A shop's owner makes a key on the account page (zappos.pk/account/ → Me → API keys) and gives it to the
program that needs the shop's figures. Read only. Everything comes from the copies each branch syncs to ZAP's cloud about every
30 seconds, so a figure can be up to a minute behind the shop.

**Address:** `https://ofakkxunkqtvruafwdhw.supabase.co/functions/v1/api/v1/<call>`
**Key:** header `X-Zap-Key: zap_…` (or `Authorization: Bearer zap_…`). Keep it secret; the owner can switch it off at any time.
**Limit:** 120 calls a minute per key.

| Call | What it gives |
|---|---|
| `GET /v1/branches` | each branch: id, code, name, last seen |
| `GET /v1/products?branch=GLB` | products and dishes with price, stock (when counted), category, barcode, on the menu or not. `branch` (code or id) is optional |
| `GET /v1/sales?from=2026-12-01&to=2026-12-22&branch=GLB` | bills: invoice number, time, day, dine-in/takeaway/delivery, order number, subtotal, discount, tax, FBR fee, total. Up to 93 days and 5000 bills a call |
| `GET /v1/daily-totals?from=…&to=…` | each branch's day: sales, bills, cash, discounts, refunds, cancelled orders |
| `GET /v1/low-stock` | each branch's low and out-of-stock items |
| `GET /v1/menu` | the chain's one menu (owner page → Menu for all branches) |

Answers are JSON: `{"data": …}`. Errors: `{"error": "BadKey", "message": "…"}` with status 401 (key), 403 (plan has no API),
404 (unknown call or branch), 422 (dates), 429 (too many calls), 503 (try again). Costs, customer names and phone numbers are never sent.

Example:
```
curl -H "X-Zap-Key: zap_…" "https://ofakkxunkqtvruafwdhw.supabase.co/functions/v1/api/v1/sales?from=2026-12-22"
```
