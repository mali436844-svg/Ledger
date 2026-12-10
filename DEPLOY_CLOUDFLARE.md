# Deploying DailyLedger to Cloudflare Pages (Production Guide)

This project is pre-configured for **Next.js Static Export (`output: "export"`)**, emitting a fast, zero-server `out/` directory ready for **Cloudflare Pages** (global edge CDN, unlimited bandwidth on the free plan, zero cold starts).

---

## 1. Deploy via Cloudflare Pages (Git Integration — Recommended)

1. Push the `sololedger` project folder to a GitHub or GitLab repository.
2. Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset**: `Next.js (Static HTML Export)` (or `None`)
   - **Root directory** (if your repo keeps the app inside `sololedger/`): `sololedger`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Add an environment variable for Node version (under **Settings → Environment variables**):
   - `NODE_VERSION` = `20` (or `22`)
5. Add your production site, analytics, and AdSense variables (see Section 3 below), then click **Save and Deploy**.

### Option B: Deploy Directly from Your Terminal (Wrangler CLI)

```bash
cd sololedger
npm install
npm run build
npx wrangler pages deploy out --project-name=dailyledger
```

---

## 2. Connect Your Custom Domain & SSL

1. In your Cloudflare Pages project, open **Custom domains** → **Set up a custom domain** (e.g., `dailyledger.tools` or your chosen domain).
2. If your domain DNS is already on Cloudflare, Cloudflare automatically adds the `CNAME` record and provisions SSL (`Full (strict)`).
3. Update `NEXT_PUBLIC_SITE_URL` in Cloudflare Pages **Environment variables** to your exact `https://` domain (without a trailing slash) and trigger a redeploy so `sitemap.xml`, `robots.txt`, and canonical tags use your live domain.

---

## 3. Analytics & Search Console Setup

Set these **Environment variables** in **Cloudflare Pages → Settings → Environment variables** (Production + Preview) and redeploy:

| Variable | Example Value | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://dailyledger.tools` | Canonical URLs, OpenGraph, `sitemap.xml`, `robots.txt` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Google Analytics 4 (`page_view`, `tool_run`, `export`, `search` events) |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | `abc123...` | Optional cookieless Cloudflare Web Analytics beacon |
| `NEXT_PUBLIC_GSC_VERIFICATION` | `google-site-verification-token` | Google Search Console HTML meta tag verification |
| `NEXT_PUBLIC_BING_VERIFICATION` | `bing-msvalidate-token` | Bing Webmaster Tools verification |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `support@yourdomain.com` | Displayed in Footer, About, Privacy, and Contact pages |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | `https://formspree.io/f/xxxxxx` | Optional JSON POST endpoint for Contact form (falls back to `mailto:` if empty) |

### Verify Google Search Console & Submit Sitemap
1. Open [Google Search Console](https://search.google.com/search-console) → **Add property** (URL prefix or Domain).
2. Add `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy, then click **Verify**.
3. Submit your sitemap URL: `https://yourdomain.com/sitemap.xml` (contains 86+ indexable tool, state LLC, side-hustle, and guide URLs).
4. Visit `/analytics` on your live site (blocked from indexing via `robots.txt` and `noindex`) to verify all integration health badges and test live browser event tracking.

---

## 4. Google AdSense Approval & Activation Checklist

DailyLedger is engineered specifically to meet Google AdSense publisher quality standards:

1. **Before Applying for AdSense**:
   - Ensure your custom domain is live on HTTPS with `NEXT_PUBLIC_SITE_URL` set.
   - Verify all policy pages load cleanly: `/about`, `/contact`, `/privacy-policy`, `/terms`, `/disclaimer`, `/editorial-policy`.
   - Confirm no placeholder ad boxes appear (our `AdSlot` component hides itself until you configure numeric slot IDs).
   - Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX` in Cloudflare Pages and redeploy:
     - Automatically injects `<meta name="google-adsense-account">` and the AdSense script in `<head>`.
     - Automatically writes `public/ads.txt` → `out/ads.txt` during `npm run build` (`prebuild` script).
     - Enables Google Consent Mode v2 (`CookieConsent` banner + Footer **Cookie Preferences** button).
2. **Submit Site in Google AdSense**:
   - Submit `https://yourdomain.com` in your AdSense dashboard.
   - Keep `NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL` and `NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE` blank during review so Auto Ads + verification work with zero invalid-slot console errors.
3. **After Approval**:
   - Create responsive Display Ad units in AdSense and copy their 10-digit numeric slot IDs into:
     - `NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL`
     - `NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE`
   - Redeploy on Cloudflare Pages to activate zero-CLS manual ad placements across tool and guide pages.
