# Competitor research and service-page decisions

Reviewed 12 December 2026 for Fireball's interactive property visualisation and Product CGI pages. This is a review of public positioning, content and demonstrations, not an independent audit of competitors' results or rankings. No search volumes, conversion uplifts or client relationships have been inferred from these sites.

## NCA — Serenity Estates

Source: https://nca373.ru/detail?slug=serenity#part-5

The page combines a short project description and facts with a large visual presentation. Twelve named chapters let a visitor jump between an estate flyover, rooms, pavilions, pools and landscape. The supplied link opens the pool-at-dusk chapter. A persistent project enquiry action sits alongside the media. NCA describes the work as a UE5 digital twin; the inspected web presentation uses a media timeline and chapter controls. It is not evidence, by itself, of a live data-connected building model.

Useful pattern: make a complex experience easy to scan and give each visual a purpose. Fireball's new pages use section links, an early study link and a prominent enquiry action. They retain Fireball's own imagery and label the recording correctly. A chaptered residence demonstration is a sensible later improvement if suitable footage and chapter timings are supplied.

## Third Space Interactive — Tools and Scan to Stream

Sources: https://thirdspaceinteractive.ca/tools and https://thirdspaceinteractive.ca/scan-to-stream

The rendered Tools page is much richer than the text returned by the search reader. It names specific tools for IFC/BIM conversion, point-cloud tiling, mesh conversion and Unreal navigation, with links to repositories or documentation. Scan to Stream explains inputs, processing, deployment and handover, and discusses retaining building properties instead of only geometry. The public repositories and concrete input/output descriptions support the technical positioning; the claims were not independently benchmarked here.

Useful pattern: define what information a digital twin contains and what survives delivery. Fireball now explains the difference between a marketing visualisation, a reusable product model and a data-connected twin. BIM retention, measured accuracy, live availability, operational data and integrations require a separate brief. The pages do not present these specialist data services as an established Fireball offer.

## Loop Studio — Portfolio, Lexus and Product CGI

Sources: https://loop-studio.io/projects, https://loop-studio.io/lexus and https://loop-studio.io/new-balance-550

The portfolio makes projects scannable through categories, delivery types and direct actions. The Lexus detail page describes the buyer's choices: paint, trim, wheels, environment and a specification export. Its product CGI example organises imagery by hero views, colourways, lifestyle compositions and detail renders. The portfolio labels the sneaker series as self-initiated, while the detail page uses wording suggesting a commission; that inconsistency is a reason not to repeat its client attribution as verified fact.

Useful pattern: explain observable features and concrete deliverables. Fireball's product page distinguishes studio images, lifestyle CGI, animation and configuration. Its chair project stays explicitly a studio study. No competitor client logos, numerical performance claims or unsupported software capabilities have been copied.

## ArchiCGI — Architectural services and interactive platform

Sources: https://archicgi.com/, https://archicgi.com/interactive-real-estate-platform/ and https://archicgi.com/immersive-3d-tours/

The site has dedicated pages for distinct buying needs. Its interactive platform page describes a site map, unit finder, interior tours, availability and enquiry handling; it also explains how a platform differs from individual images or tours. Briefing requirements, package boundaries, pricing factors, delivery and FAQs sit near enquiry actions. Numerical results and delivery promises on these pages are competitor claims, not independently verified benchmarks.

Useful pattern: answer procurement questions before the first call. Fireball's service pages now state the audience, possible outputs, required references, cost drivers and six review stages. Plot selectors and live availability are questions to scope, not advertised existing features. Fireball does not inherit ArchiCGI's prices, deadlines, scale or sales claims.

## Keyword and content decisions

- Property page: interactive property visualisation, architectural CGI, off-plan presentation, virtual show homes, 360° tours, real-time walkthroughs, material options and digital twins.
- Product page: Product CGI, 3D product rendering, furniture CGI, lifestyle imagery, colourways, material configurators, product animation and digital product twins.
- Digital twins, BIM, augmented reality and data integration appear in explanatory content with appropriate scope. They are not hidden keyword lists or promises of capabilities unsupported by the portfolio.
- One substantial destination per service; no near-duplicate location or synonym pages. Existing project URLs stay intact, with contextual links to their service page.
- The two current demonstrations are recordings. Creating a relevant live property or furniture experience remains a separate production task.

## Technical work accompanying the pages

- All six known Vimeo videos now have original publication dates and durations verified against `https://vimeo.com/api/v2/video/{id}.json`. The API returned 5 November 2026 for each original upload. Date-only ISO values avoid inventing a timezone for its offset-free timestamp.
- The two new primary pages bring the sitemap and consented analytics allowlist to 20 routes. Preview builds remain noindex and analytics remain disabled on local origins.
- Old root addresses and the moved article retain immediate meta-refresh redirects, destination canonicals and visible fallback links. Production redirects are crawlable, excluded from the sitemap and load no application JavaScript. Preview redirects remain noindex. Retired technical services retain real 404 responses.
- GitHub Pages does not provide this build with configurable server redirect rules. These changes do not claim HTTP 301/308 responses. Google recognises zero-second meta refreshes as permanent redirects, while recommending server redirects where possible.
- Existing Google results may continue to show old URLs until recrawled. Validation or indexing requests do not guarantee that Google will index, consolidate or rank a page.

Google references: [redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects), [canonicalisation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [video metadata](https://developers.google.com/search/docs/appearance/structured-data/video).
