# Contact form protection

## Already in the code (`app/api/contact/route.ts`)

| Check | Result when it fails |
|---|---|
| `Origin` must match the request's host; cross-site requests refused | 403 |
| `Content-Type` must be `application/json` | 415 |
| Body at most 40,000 bytes | 413 |
| Hidden honeypot field `website` | answers "ok", sends nothing |
| Field validation, HTML escaping | 400 |
| 5 sendable messages per 10 minutes per IP | 429 with `Retry-After` |

## What the code cannot do

- The rate limit lives in the memory of one server instance. It is not shared
  between instances or regions and resets on a cold start or deployment.
- The origin check stops other websites using a visitor's browser. A script can
  send any `Origin` header it likes.
- The honeypot only stops simple bots.

## To configure in Vercel (not done, cannot be done from the repository)

1. Project → **Firewall** → **Configure** → **+ New Rule**.
2. Name: `Contact form rate limit`.
3. **If**: Request Path **Equals** `/api/contact`, **and** Method **Equals** `POST`.
4. **Then**: **Rate Limit** (accept the pricing dialog if shown).
5. Strategy **Fixed Window**, window **10 minutes** (600 s), limit **10** requests.
6. Key: **IP**.
7. Action: **Too Many Requests (429)**. To observe first, choose **Log**; Log blocks nothing.
8. **Save Rule** → **Review Changes** → **Publish**.

The limit is 10, higher than the code's 5, because Vercel counts every POST,
including rejected ones, so someone correcting a mistake is not blocked.

Per Vercel's documentation (page dated 2026-08-28,
https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting):

- Available on all plans. Hobby allows **one** rate limit rule per project.
- Window 10 s to 10 min on Hobby and Pro.
- Counters are per region, so the worldwide total can exceed the limit.
- Pricing depends on plan and region; check it in the dialog.

## Also check in Vercel and Resend

- `RESEND_API_KEY` is set for **Production** (Settings → Environment Variables).
  Redeploy after changing it.
- The sending domain of `hello@drypointcreative.com` is verified in Resend.

## Verify after deploying

1. Send one real enquiry from the live form; confirm it arrives and that Reply
   goes to the sender.
2. In Firewall, confirm the rule is published and shows matching traffic.
3. Optional: send more than 10 POSTs in 10 minutes from one connection and
   expect 429. Use invalid data (for example `{}`) with a matching `Origin`, so
   no email is sent. This blocks your own address for the rest of the window.

## Not included

CAPTCHA, persistent shared storage for the in-code limit, and Resend spend or
volume alerts. Add them only if abuse appears.
