# Early access signups

The marketing site does not store signups. When someone submits the form on `/early-access`, their browser sends the answers to an endpoint you host.

If that endpoint is not configured, the page does not crash. It asks the visitor to email contact.boardandgo@gmail.com, with their answers filled in.

## Environment variable

Name: `NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT`

Value: the full URL of your signup endpoint, for example `https://api.example.com/early-access`.

Use an `https://` URL on another host. This Next.js app has no signup API of its own.

### Locally

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT` to your URL.
3. Restart `npm run dev`.

Leave the value blank to try the email fallback.

### On Vercel

This variable is public. Next.js copies it into the browser bundle when the site is built. Changing it does nothing until the site is built again.

1. Open the Vercel project for this site.
2. Go to Settings, then Environment Variables.
3. Add `NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT`.
4. Paste the full endpoint URL.
5. Apply it to Production. Add Preview only if preview deployments should send real signups.
6. Redeploy. In Deployments, open the latest production deployment and choose Redeploy. A running deployment will keep the previous value until that rebuild finishes.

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

## What your endpoint must do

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
