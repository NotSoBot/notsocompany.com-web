# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People checking who runs NotSoBot and its sister sites. They arrive from a link in NotSoBot's terms, from a privacy
link on notsobot.com, notsostudio.com, notsogames.com, notsosafety.com or nsb.gg, or as a reviewer at Discord or a payment company,
and want to see the company and what it owns. People looking for the products themselves are a second audience: the
page sends them on.

## Product Purpose

notsocompany.com is the company's own site. It says who the company is (Not So LLC, doing business as NotSoCompany),
lists what it owns, and hosts the company's privacy policy. Success is a visitor confirming who is behind a product
and reaching that product or the policy in one step.

## Operating Context

- Two pages: `/` (what the company owns) and `/privacy` (the privacy policy for this site and for the Umami analytics
  that notsocompany.com, notsobot.com, notsostudio.com, notsogames.com, notsosafety.com and nsb.gg load from `oasis.notsocompany.com`).
- Each product keeps its own detail, terms, privacy policy and support on its own site. NotSoBot's privacy policy is
  notsobot.com's, not this one.
- `www.notsocompany.com`, `notso.company` and `www.notso.company` redirect here. Contact is
  `privacy@notsocompany.com`.
- One Cloudflare Worker serves the built pages (`worker/`, `src/`, see `README.md`).

## Capabilities and Constraints

- The site stays this small: the products list and the privacy policy. A new product is a new row on the home page
  (one entry in `PRODUCT_GROUPS`, `src/Home.tsx`), not a new page.
- English only. No accounts, no sign-in, no forms.
- The privacy policy states that the site sets no cookies, that its fonts and images come from notsocompany.com
  itself, and exactly what the analytics record. Changes to the site must keep those statements true, or the policy
  and its date change with them.
- Products listed today, grouped into **Apps** and **Models**:
  - **Apps:** NotSoBot (with nsb.gg, its short links and file host), NotSoStudio, NotSoGames, NotSoFish, NotSoSpace.
  - **Models:** NotSoSafety.

## Brand Commitments

- Names: NotSoCompany is the trade name used in branding. Not So LLC is the registered company and appears in legal
  text only (`src/constants.ts`). No trademark is claimed.
- The company mark is NotSoBot's sunglasses cut from its logo (`README.md`, "Logo"). Each product's mark is that
  product's own, copied as it is from its site. The pixel "NSS" and "NSG" plates are placeholder logos. `NotSoSafetyLogo.svg` is NotSoSafety's dark-background placard lattice mark.
- Voice: plain, friendly, short. Sentence case headings and labels, no uppercase kickers, no decorative emojis.

## Evidence on Hand

- Marks: `src/assets/logos/NotSoCompanyLogo.svg`, `NotSoLogo.svg` (with NotSoBot's real effect outputs in
  `src/assets/logos/effects/`), `NotSoStudioLogo.svg`, `NotSoGamesLogo.svg`, `NotSoFishLogo.svg`, `NotSoSpaceLogo.svg`, `NotSoSafetyLogo.svg`.
- The privacy policy text and the company's registered details: `src/Privacy.tsx`.
- NotSoBot started in 2016 (`FOUNDED_YEAR`).
- Not on hand, never to be made up: team or founder details, company history, user or server counts, testimonials,
  press.

## Product Principles

1. Identity first: a visitor learns who the company is and what it owns at a glance.
2. Send people on: this site points to each product, it does not explain or sell it.
3. Stay small: growth is one more row, not more pages.
4. Legal text is a promise: what the policy says about the site stays true of the site.
