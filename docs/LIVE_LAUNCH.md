# Production launch and rollback

The owner authorised pushing the new static site to GitHub and replacing the old live website on **9 November 2026**, while preserving all previous data.

## Target and preserved data

- Production URL: https://fireballstudios.co.uk/
- Repository: https://github.com/infofireballstudios-369/fireball-studios-website
- Publication: the manually dispatched GitHub Pages workflow on `main`, publishing only `dist/`.
- Previous live commit: `fd8d42bb6b2f1176603a4a88d37abff0d162db18`.
- Complete old website backup: [archive/live-before-static-20261109](https://github.com/infofireballstudios-369/fireball-studios-website/tree/archive/live-before-static-20261109).
- A second local archive and the original Pages/DNS settings are retained in `.archive/live-before-static-20261109/`, ignored by Git and excluded from publication.
- The original Next.js project, source media and existing Next.js review branch remain preserved. No force-push or history reset is needed.

The existing custom-domain assignment, HTTPS enforcement and website DNS records are retained. Zoho mailbox MX, SPF, DKIM and verification records are not changed. The domain registration and existing mailbox remain active. The old active design is replaced through a new Pages deployment rather than by deleting its backup or history.

## Production settings

`FIREBALL_INDEXING_ENABLED=true` enables the 18 primary sitemap entries and indexable metadata. The `configure-pages` action supplies the existing custom-domain URL; output checks validate canonicals and social/structured URLs. Local builds continue to default to noindex previews. `FORM_PROVIDER=formsubmit` targets info@fireballstudios.co.uk without a backend or private credentials. `public/CNAME` retains the existing domain in the build.

The form uses the same FormSubmit recipient URL as the old website, so existing activation may carry over. Complete activation if prompted and verify a labelled inbox test. Provider acceptance is not confirmed receipt. Direct-email and copy-brief alternatives remain visible. Follow [CONTACT_SETUP.md](CONTACT_SETUP.md); do not claim email delivery works before that check.

Twelve useful old root HTML addresses have static meta-refresh redirects and visible fallback links. These preserve incoming links to current pages; they are not HTTP 301 responses. Removed technical-service addresses intentionally return the new 404 page rather than advertising services the studio does not offer.

## Checks and remaining limits

The launch preparation passes TypeScript, 64 tests and the production-domain static build. There are 32 generated documents, 18 indexable primary pages, complete local WebP sequences and no initially mounted Vimeo/configurator players. HTTP checks cover both root and repository-prefix hosting. See [VERIFICATION.md](VERIFICATION.md) for the earlier preparation record, and [SEO_GUIDE.md](SEO_GUIDE.md) for topic management and Search Console steps.

Real browser/mobile scrolling, Vimeo playback, WebGL and form CAPTCHA/inbox checks remain outstanding because the browser host was unavailable. GitHub Pages has usage and business-hosting restrictions; see [DEPLOYMENT.md](DEPLOYMENT.md). High-resolution tiers can exceed its soft monthly bandwidth allowance at repeated full traversals; measured sizes are in [MEDIA_QUALITY.md](MEDIA_QUALITY.md). No paid hosting, billing upgrade or automatic recharge is enabled.

## Restore the old website if needed

The backup branch contains the old site's complete root files, including its original CNAME. To restore it without resetting or deleting any source history, an authorised maintainer can switch Pages back to that legacy source:

```sh
gh api --method PUT \
  repos/infofireballstudios-369/fireball-studios-website/pages \
  --input docs/rollback-pages.json
```

Then inspect the Pages build status and verify the public domain serves the old version. This changes the Pages source to the preserved backup branch; it does not delete the new source. DNS and email records remain unchanged. Future return to the new site uses Pages → GitHub Actions and its manual workflow on the approved `main` commit.

## Deployment record

**Published successfully on 9 November 2026.**

- [GitHub Actions run 42716503917](https://github.com/infofireballstudios-369/fireball-studios-website/actions/runs/42716503917): build and deployment both succeeded. The publish step completed at 23:05:26 GMT.
- Published application commit: `a26744dc428d8aa28d5c1b2715a067791d78fbdf`.
- Public verification at `2026-11-09T23:08:09.007Z` confirmed all 32 documents, 765 internal references, 65 valid fragments, 18 sitemap entries and required responsive/native 4K assets. The standalone configurator file is reachable; its scripts were not executed by these HTTP checks.
- `www` redirects to the HTTPS apex domain. Unknown and retired service routes return the new 404 page.
- Primary pages are indexable; legacy redirects and 404 remain noindex. This is not confirmation that a search engine has indexed or ranked the pages.
- Domain assignment and HTTPS enforcement remain intact. A before/after comparison confirms website A/AAAA, `www` CNAME, mail MX and nameservers unchanged.
- All 765 checked Next.js source/media files and its Git status remain unchanged.
- No form submission was made. Existing FormSubmit activation may carry over, but inbox delivery and browser/mobile/Vimeo/WebGL interaction still need a real user check.

The later documentation-only commit records this result; it does not change the published application assets. The workflow remains manual, so future publication requires an explicit Run workflow action on the intended commit.


## Contact delivery revision

The owner reported that a FormSubmit success page did not produce an enquiry or activation email. Ordinary email reached the studio and Zoho Quarantine was empty. The replacement uses the existing Netlify Free team only for a small isolated capture form; the main website/media stay on GitHub Pages.

- Capture project: `fireball-studios-enquiries`, ID `53f38868-600d-47ff-b31d-d2ddc944bf6f`.
- Public form: https://fireball-studios-enquiries.netlify.app/
- Stored form: `fireball-project-enquiry`, ID `6af25a79aa0baf0769264ad8`.
- Only notification recipient: **info@fireballstudios.co.uk**. The owner confirmed the Netlify email; provider state shows no pending confirmation and no recipient restriction.
- Separate build `capture-dist/`; no Node/custom function runtime. CAPTCHA, honeypot, shared four-field validation, retained briefs after network errors and checked frame messages are in place.
- The account was verified Free, with automatic top-ups disabled. Two production form deploys use 30 of the 300 included credits; no paid plan or recharge was enabled.
- The old Next.js preview, original files, production domain and email DNS are preserved.

The contact-mode deployment succeeded: [GitHub Actions run 42724325344](https://github.com/infofireballstudios-369/fireball-studios-website/actions/runs/42724325344), application commit `a116251e7e5f085bc32e2108a99ce557b0bbe5df`. All 78 tests, both static builds and root/repository-prefix checks pass. Public checks at `2026-11-10T00:00:14.537Z` verified 32 documents, 765 internal references, 65 valid fragments and 18 sitemap entries, plus the exact Netlify capture URL and framing policy. The capture deployment is `6af25c49b98dafe2acae617d`.

The owner confirmed the notification email, and the provider API verified no pending confirmation/restriction. The last dashboard check had no verified test submission yet. **Actual enquiry capture and inbox receipt remain pending a labelled human CAPTCHA test**; no agent-generated enquiry was sent. Real browser/mobile layout review also remains outstanding because browser access was unavailable. See [CONTACT_SETUP.md](CONTACT_SETUP.md) for operation and maintenance.

## Service pages and search repairs — 12 December 2026

Published application commit `9d28a1c06be42ba0af25849897867c5f6e95fe3a` through [GitHub Actions run 49042552691](https://github.com/infofireballstudios-369/fireball-studios-website/actions/runs/49042552691). Both build and deployment succeeded.

- New live pages: [Interactive Property Visualisation](https://fireballstudios.co.uk/services/interactive-property-visualisation/) and [Product CGI](https://fireballstudios.co.uk/services/product-cgi/).
- Each page has original service copy, relevant studio proof, deliverable comparisons, briefing requirements, pricing factors, six FAQs, service structured data and contextual internal links. Digital-twin terminology is qualified to distinguish visual sales experiences from systems connected to operational data. See [the competitor research and implementation decisions](COMPETITOR_RESEARCH_2026-12.md).
- Added verified original Vimeo publication dates and durations to all six video definitions. Dates come from Vimeo's public metadata rather than the redesign date.
- Simplified all 13 legacy/alias redirects to immediate meta refresh with a visible fallback link and matching destination canonical. Production redirects now permit indexing so Google can process the consolidation signals; they remain excluded from the sitemap and analytics. These are static page redirects, not HTTP 301 responses. Preview indexing restrictions and intentional 404 responses remain in place. This supersedes the original launch's redirect `noindex` setting above.
- Automated checks passed: 117 tests, TypeScript, production builds, root and repository-prefix checks. The live HTTP audit verified 34 documents, 20 sitemap entries, all six video metadata records, all 13 redirects, analytics coverage on 20 primary pages, and genuine 404 responses for retired technical services and an unknown URL.
- Real desktop and 390-pixel mobile browser checks passed for both service layouts, navigation, anchors and FAQs. Vimeo chair-film playback, closing the player and focus restoration were checked. These checks supersede the earlier browser-review limitation for the reviewed interactions; they do not constitute an enquiry-delivery or comprehensive WebGL test.
- Search Console confirmed **Validation started** on 12 December for the missing video `uploadDate` issue. Full validation is pending.
- Search Console confirmed **Indexing requested** separately for both new service pages. The updated sitemap was submitted successfully and shows **Success, 20 discovered pages**. The current `/about/` destination is already indexed. Crawl requests do not confirm indexing or ranking, and old search results may remain until Google recrawls and consolidates the legacy URLs.

No DNS, mailbox, billing, consent or hosting-provider changes were made. The original site backup and source-media library remain preserved. This later documentation-only commit records the release; it does not require a new Pages deployment.

## Furniture CGI and buyer guides — 13 December 2026

Published application commit `473bb28c673e76fa96bdff9d267ea2ca9fc059ec` through [GitHub Actions run 49047063348](https://github.com/infofireballstudios-369/fireball-studios-website/actions/runs/49047063348). Build and deployment succeeded.

- Four new live pages: [Furniture CGI](https://fireballstudios.co.uk/services/furniture-cgi/), [Furniture CGI pricing](https://fireballstudios.co.uk/blog/furniture-cgi-pricing/), [Product CGI versus photography](https://fireballstudios.co.uk/blog/product-cgi-vs-photography/), and [360° property tours versus real-time walkthroughs](https://fireballstudios.co.uk/blog/360-property-tours-vs-real-time-walkthroughs/).
- Expanded the existing property briefing guide for virtual show homes, retaining its original publication date and displaying its revision date. Added contextual links across services, guides, navigation, footer and Industries.
- Published owner-supplied commercial statements across the service pages and relevant guides: aiming to provide the best rate, matching lower comparable quotes for the same scope, past projects delivered within 24–48 hours, and full customisation support. Turnaround, review rounds and scope are agreed per project; the copy does not promise universal 24–48-hour delivery or unlimited revisions.
- All three service pages now have nine visible FAQs. Buyer guides include semantic comparison tables and distinguish marketing visualisation from digital twins connected to operational data.
- Automated checks passed: 119 tests, TypeScript, production builds and root/repository-prefix HTTP checks. There are 38 generated documents and 24 primary sitemap entries. The production audit at `2026-12-13T00:43:11.791Z` confirmed HTTP 200 responses, correct canonicals, indexable metadata, one H1 per primary page, unique site-name suffixes in titles, analytics coverage and all 24 sitemap URLs.
- Desktop and 390-pixel mobile review passed for the new service and guide layouts, navigation, contact links, FAQs and comparison tables. Wide tables scroll inside their own labelled, keyboard-accessible region without horizontal page overflow. No enquiry was sent.
- Search Console confirmed **Indexing requested** for the Furniture CGI service page. The updated sitemap was submitted successfully and shows **Success, 24 discovered pages**, last read 13 December. The three new guides are included in that sitemap; separate indexing requests were not submitted for them. Indexing and rankings remain pending.

No DNS, mailbox, billing, consent or hosting-provider changes were made. This documentation-only record does not require another Pages deployment.
