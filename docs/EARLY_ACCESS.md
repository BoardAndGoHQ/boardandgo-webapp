# Early access signups

Signups from `/early-access` are saved in a Neon Postgres database (project `boardandgo`, table `signups`).

The browser posts the answers to a Cloudflare Worker, `https://early-access.boardandgo.workers.dev/early-access`. The Worker's source is in `workers/early-access/index.js`. It checks the body, rate-limits by hashed IP (10 per hour), and upserts by email, so a repeat signup updates the row instead of adding a duplicate.

## Reading signups

Open the Neon console, project `boardandgo`, SQL Editor:

```sql
SELECT created_at, email, platforms, fly_frequency, would_pay, question, ref, utm_source
FROM signups ORDER BY created_at DESC;
```

## Worker secrets

Set on the Worker in Cloudflare (Workers & Pages, early-access, Settings, Variables and Secrets). They are never in this repo.

- `DATABASE_URL`: connection string for the `signup_writer` role. That role can only SELECT, INSERT and UPDATE on `signups`.
- `IP_SALT`: random string used to hash client IPs.

## Changing the endpoint

The URL above is the default in `src/content/site.ts` (`earlyAccess.endpoint`). `NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT` overrides it when set. Set it to an empty string to turn sending off and show the email fallback (contact.boardandgo@gmail.com) instead. It is baked in at build time, so redeploy after changing it.

## What the browser sends

`POST` with this header:

```
Content-Type: application/json
```

No cookies and no API key are sent. The body is JSON. Every key below is always present. Unknown text is an empty string. `consent` is the boolean `true`, not the string `"true"`.

| Field | Type | Meaning |
| --- | --- | --- |
| email | string | Trimmed, lower-case email address |
| platforms | string[] | Any of `ChatGPT`, `Claude`, `Gemini`, `Grok`, `Other`. The form requires at least one. Order is that list, not the order they were ticked. |
| flyFrequency | string | `weekly`, `monthly`, `a few times a year`, or `rarely` |
| wouldPay | string | `yes`, `maybe`, or `no` |
| question | string | Optional comment, trimmed. Empty string when they left it blank. At most 2,000 characters. |
| consent | boolean | Always `true` when a signup is sent. The form will not send without the checkbox. |
| ref | string | The `ref` query parameter on the page URL, or `""` |
| utmSource | string | The `utm_source` query parameter, or `""` |
| utmMedium | string | The `utm_medium` query parameter, or `""` |
| utmCampaign | string | The `utm_campaign` query parameter, or `""` |
| referrer | string | `document.referrer` when they submitted, or `""` |
| submittedAt | string | UTC time of the click, ISO 8601, for example `2026-04-02T15:04:00.000Z` |

Example:

```json
{
  "email": "ada@example.com",
  "platforms": ["ChatGPT", "Claude"],
  "flyFrequency": "monthly",
  "wouldPay": "yes",
  "question": "Will this work inside a custom GPT?",
  "consent": true,
  "ref": "launch-email",
  "utmSource": "newsletter",
  "utmMedium": "email",
  "utmCampaign": "early-access-24h",
  "referrer": "https://www.google.com/",
  "submittedAt": "2026-04-02T15:04:00.000Z"
}
```

Links on the homepage and pricing page keep `ref`, `utm_source`, `utm_medium` and `utm_campaign` when they point at `/early-access`, so a campaign URL on the homepage is still there when the form is submitted.

There is a hidden honeypot field in the form. If it is filled in, the page shows the success message and does not call you. You will not see that field in the JSON.

## What the endpoint does (contract for any replacement)

The form is on `https://www.boardandgo.com` and `https://boardandgo.com`. Because the body is JSON, the browser sends a CORS preflight (`OPTIONS`) before the `POST`.

For both origins:

- Respond to `OPTIONS` with a success status (204 is fine).
- Respond to `POST` with any status from 200 to 299 when the signup is saved. The page treats every 2xx as success and does not read the body. 204 is fine.
- On the preflight and on the `POST`, send:
  - `Access-Control-Allow-Origin` set to the request's `Origin` when that origin is `https://www.boardandgo.com` or `https://boardandgo.com`
  - `Access-Control-Allow-Methods: POST, OPTIONS`
  - `Access-Control-Allow-Headers: Content-Type`
  - `Vary: Origin`
- Use a non-2xx status when the signup is not saved. The page shows a generic error that asks the visitor to email contact.boardandgo@gmail.com, and it does not show your response body.

The page does not retry. The visitor can submit again.

Other websites' pages cannot call you from their visitors' browsers if you only allow those two origins. Anyone can still `POST` with a tool like curl, so check the body (email present, `consent` is true, strings not enormous) and rate-limit the route.

You can try the contract with curl. Replace the URL with yours:

```bash
curl -i -X OPTIONS "https://api.example.com/early-access" \
  -H "Origin: https://www.boardandgo.com" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type"

curl -i -X POST "https://api.example.com/early-access" \
  -H "Origin: https://www.boardandgo.com" \
  -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","platforms":["ChatGPT"],"flyFrequency":"monthly","wouldPay":"maybe","question":"","consent":true,"ref":"","utmSource":"","utmMedium":"","utmCampaign":"","referrer":"","submittedAt":"2026-04-02T15:04:00.000Z"}'
```

Repeat both calls with `Origin: https://boardandgo.com`.
