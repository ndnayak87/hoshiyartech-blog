# Automatic delivery — setup (10 steps)

Ye folder Razorpay payment ke baad **automatic email + download link** bhejta hai.

## 1. Razorpay Payment Page banao

Razorpay Dashboard → **Payment Pages** → Create:

- Title: `Canva Template Bundle`
- Amount: `30`
- Collect: **Name, Email, Phone**
- Success message: "Email par download link bheja gaya hai"
- **Callback URL:** `https://www.hoshiyartech.in/store/thank-you`
- Publish karo → URL milega (`https://rzp.io/l/...`)

## 2. Resend account

1. [resend.com](https://resend.com) → sign up
2. **Domains → Add Domain → hoshiyartech.in**
3. DNS me 2–3 records add karo (Resend dikhata hai)
4. Verify hone ke baad **API Keys → Create** → key copy karo

## 3. Firebase Blaze plan

Cloud Functions ke liye Blaze chahiye (free quota me bill ₹0 rehta hai).
Firebase Console → project `hoshiyartech-c61ee` → Upgrade.

## 4. Secrets set karo

```bash
firebase functions:secrets:set RESEND_API_KEY
firebase functions:secrets:set RAZORPAY_WEBHOOK_SECRET
```

`RAZORPAY_WEBHOOK_SECRET` aap khud banate ho (Razorpay dashboard me webhook banate waqt).

## 5. Config file

```bash
cd functions
cp .env.example .env
```

`.env` me bharo:

- `PRODUCT_CANVA_URL` — Canva → Share → **Template link**
- `PRODUCT_PDF_STORAGE_PATH` — optional, Firebase Storage me PDF ka path
- `EMAIL_FROM` — verified domain ka email

## 6. Deploy

```bash
cd functions
npm install
cd ..
firebase deploy --only functions
```

Deploy ke baad URLs milenge:

```
https://asia-south1-hoshiyartech-c61ee.cloudfunctions.net/razorpayWebhook
https://asia-south1-hoshiyartech-c61ee.cloudfunctions.net/orderDownload
https://asia-south1-hoshiyartech-c61ee.cloudfunctions.net/resendDownloadLink
https://asia-south1-hoshiyartech-c61ee.cloudfunctions.net/health
```

## 7. Razorpay webhook

Razorpay Dashboard → **Settings → Webhooks → Add New Webhook**

- URL: `.../razorpayWebhook`
- Secret: wahi jo step 4 me daala
- Events: **payment_link.paid**, **payment.captured**, **order.paid**

## 8. Frontend env

Project root me `.env` banao:

```bash
VITE_CHECKOUT_URL=https://rzp.io/l/YOUR_PAGE
VITE_FUNCTIONS_BASE=https://asia-south1-hoshiyartech-c61ee.cloudfunctions.net
```

Phir:

```bash
npm run build
firebase deploy --only hosting
```

Iske baad store page pe **Buy now** button apne aap aa jayega.

## 9. Test

1. Razorpay **Test Mode** on karo
2. Test card `4111 1111 1111 1111` se payment
3. Email aaya? `/store/download?o=...&t=...` khula?
4. Razorpay dashboard → Webhooks → **logs** check karo

## 10. PDF private rakhna

Firebase Storage me PDF upload karo → path `.env` me daalo.
Function 15 minute ka **signed URL** banata hai — direct public link kabhi na do.

---

## Troubleshooting

| Problem | Check |
|---|---|
| Email nahi aaya | `functions:log`, Resend dashboard, spam folder |
| 400 invalid-signature | Webhook secret galat hai |
| 403 Origin not allowed | `ALLOWED_ORIGINS` me site ka exact URL daalo |
| 410 expired | `DOWNLOAD_TOKEN_DAYS` badhao ya resend karo |
| PDF link nahi bana | Storage path/bucket galat, ya service account ko sign permission nahi |

## Note

`orders` collection client se read/write nahi ho sakta (rules me block hai).
Sab kuch Cloud Functions Admin SDK se hota hai.
