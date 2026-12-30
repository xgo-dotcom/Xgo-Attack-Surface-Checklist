# Xgo Attack Surface Checklist v1000.0

Original defensive, educational app to shrink your own attack surface: list the devices, accounts and sites **you own**, work a 30-check hardening checklist by hand, learn the account and exposure habits that matter, get a prioritised fix plan, export a report, and test yourself with a short quiz.

US$19 · By Joel Garland

## How to use — step by step
1. Open `index.html` (Preview before going live — nothing goes live until moelzy approves).
2. In **Assets**, add your phone, computer, router, email, website and smart-home gear. Answer who can reach each one, whether updates are on, and whether extra sign-in protection (MFA/passkey/screen lock) is set. Each asset gets an attention rating from your answers. Never type a password or code — names and settings only.
3. In **Checklist**, work the 30 checks across Devices, Network, Accounts, Software, Data & backups and Public footprint. Tick only what you have actually looked at; search to jump to a topic.
4. Read **Accounts** and **Exposure** for the why: unique passwords, MFA, recovery details, router settings, your own website and domain email, and what you share publicly.
5. In **Fix Plan**, do the top remaining fixes first, then copy the report or export it as `.txt` or JSON, or print it.
6. In **Quiz**, answer eight questions and read the why line under each.
7. Review monthly: new device, account or app? Add it and re-check.

## Honest limits
- **Defensive only, own assets only.** This app does **not** scan, probe, ping, capture packets or exploit anything. It has no network tools at all — every answer is manual entry, typed by you.
- It is **not a penetration test**, security audit or guarantee. A 100% score means you did the basics by hand; it does not prove you cannot be hacked.
- Never store passwords, PINs, one-time codes or secret keys here. The app blocks notes that look like secrets, but the safest secret is the one you never type.
- Only check systems you own or have clear written permission to check. Checking other people's systems without permission can be illegal.
- If you think an account or device is already compromised, contact the provider through its official app, your bank if money is involved, or a qualified professional. In Australia, cybercrime can be reported to ReportCyber via cyber.gov.au.
- No cloud, no account, no tracking, no external links, scripts or network calls in the page. Assets and ticks stay in localStorage on this device/browser; clearing browser/site data can delete them, so export a report to keep a copy.
- The shield picture is an AI-generated illustration — not a photograph. The picture guide is an educational diagram.

## How the score works
Each check carries a weight of 1–3 by how much it reduces risk; your hardening score is ticked weight divided by total weight. Asset attention adds points for public reach (+3) or internet reach (+2), outdated software (+3), unknown updates (+2), manual updates (+1), no extra sign-in protection (+2) or unknown (+1). Simple, visible maths — no black box.

## Package
Exactly 12 files: `index.html`, `README.md`, `test.js`, `icon.webp` (256×256, also embedded in the page so it shows in preview), `LICENSE`, `CODEOWNERS`, `CONTRIBUTING.md`, `BRANCH-PROTECTION.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `.gitignore`, `CHANGELOG.md`.

Run the tests with `node test.js`.

## Permission rules
Ask first before coding: open an issue and wait for moelzy to agree. No direct pushes to main. Pull request only, at least one approval from moelzy, and moelzy merges himself.

All Rights Reserved — Copyright (c) Joel Garland / Xgo. No copying, redistribution or commercial use without written permission, except using the purchased copy as intended.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.

## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support and help

For support or help with this package, contact Xgo through the place you bought or downloaded it from, and say which package and version (v1000.0) you are using and what happened. Never send your password, card details or one-time codes to anyone — Xgo will never ask for them. Payment help and cancellations are handled safely inside Stripe (or PayPal once live) through the checkout link in the app where shown, not by bank transfer, gift card or code. Code changes are ask-first and pull-request only, need moelzy's approval, and only moelzy merges.

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Attack Surface Checklist uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Demo / starter limits apply — see package page.
