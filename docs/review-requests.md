# Review requests after every job

Goal (Days 8–30 plan, row 10): a steady 8–12 new Google reviews a month, asked for after every completed job, never in bursts.

## What we have

| Item | Where | Link it uses |
|---|---|---|
| Printable card, A6, English + Arabic (PDF for the printer) | `public/downloads/agec-review-card-a6.pdf` → https://agec.ae/downloads/agec-review-card-a6.pdf | QR: `https://agec.ae/review?utm_source=qr&utm_medium=print&utm_campaign=review_card` |
| Same card as an image (1240 × 1748 px, A6 at 300 dpi) | `public/downloads/agec-review-card-a6.png` | same QR |
| WhatsApp messages (below) | this file | `https://agec.ae/review?utm_source=whatsapp&utm_medium=message&utm_campaign=review_request` |
| "Happy with our work? Leave a review" link | /quote/thank-you (already there) and the contact form's "Message sent" box (English + Arabic) | the Google review link in `src/data/business.ts` |

`https://agec.ae/review` redirects to our Google review form (`src/app/review/route.ts`), so the printed QR keeps working if Google's link ever changes. To change the card text, edit and re-run `node scripts/generate-review-card.mjs`.

**Measuring:** the count that matters is the Google review total (the site syncs it daily, see `docs/review-sync.md`). The UTM tags on the two links do **not** reach Google Analytics: `/review` redirects on the server before any page (and GA4) loads. They only appear in the Vercel request logs. If you want QR versus WhatsApp counts in GA4, that needs a small change to `/review` (log or forward the source). Not done here.

## Rules for technicians

1. Ask only **after the job is finished** and the customer has seen the result.
2. Ask **every** customer the same way. Don't ask only the happy ones, and never ask for "5 stars".
3. **No gifts, discounts or favours** for a review. Google's policy forbids incentives.
4. One reminder at most, 2–3 days later. Then stop.
5. Never write a review for a customer or post one from a company phone.

## WhatsApp message (send after the job)

**English**

> Hi {customer name}, thank you for choosing AGEC today. If you're happy with the work, would you leave us a short Google review? It takes about a minute:
> https://agec.ae/review?utm_source=whatsapp&utm_medium=message&utm_campaign=review_request
> Thank you, {technician name}, AGEC

**Arabic** (listed in ARABIC_REVIEW.md for native-speaker review)

> مرحباً {اسم العميل}، شكراً لاختيارك AGEC اليوم. إذا كنت راضياً عن العمل، هل يمكنك ترك تقييم قصير لنا على Google؟ لن يستغرق أكثر من دقيقة:
> https://agec.ae/review?utm_source=whatsapp&utm_medium=message&utm_campaign=review_request
> شكراً لك، {اسم الفني}، فريق AGEC

## Reminder (once, 2–3 days later, only if no review yet)

**English**

> Hi {customer name}, a quick reminder: if you have a minute, we'd appreciate your review of our work on Google:
> https://agec.ae/review?utm_source=whatsapp&utm_medium=message&utm_campaign=review_request
> Thank you, AGEC

**Arabic**

> مرحباً {اسم العميل}، تذكير بسيط: إذا كان لديك دقيقة، يسعدنا تقييمك لعملنا على Google:
> https://agec.ae/review?utm_source=whatsapp&utm_medium=message&utm_campaign=review_request
> شكراً لك، فريق AGEC

## Card text (printed)

- EN: "Happy with our work?" / "Scan the code to leave us a Google review." / "Thank you for choosing AGEC." / phone / agec.ae
- AR: «هل أنت راضٍ عن عملنا؟» / «امسح الرمز واترك تقييماً على Google.» / «شكراً لاختيارك AGEC.»
