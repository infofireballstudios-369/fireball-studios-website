import type { BlogPost } from "./blog";
import type { SeoPage } from "./seo";
import { serviceOffer } from "./serviceOffer";

export const buyerGuides: Omit<BlogPost, "readTime">[] = [
  {
    slug: "furniture-cgi-pricing",
    title: "Furniture CGI pricing: what shapes your quote?",
    excerpt: "Compare furniture CGI quotes around the work you actually need: modelling, roomsets, finishes and delivery. Our price-match promise and customisation support explained.",
    publishDate: "2026-12-13", author: "Fireball Studios", category: "Furniture & products",
    image: "images/projects/5/5.1.webp",
    content: [
      {
        heading: "Start with the finished image set",
        paragraphs: [
          "A useful furniture CGI quote starts with a list of products and the images you need. One isolated chair image, a styled living-room scene and a whole catalogue of finish variants involve different work. An attractive per-image figure tells you little until the modelling, styling and review requirements are clear.",
          "For example, a chair shown from three angles in two fabrics creates six planned outputs. A lifestyle roomset and a close-up of its stitching add different production tasks. Describe that set in your brief so each studio is quoting the same work. This is an example of how to plan a quote, not a fixed-price package.",
        ],
      },
      {
        heading: "The main furniture CGI cost factors",
        paragraphs: ["Share the references you already have. A usable model may reduce some preparation, but its geometry and materials still need checking for the intended views. A model suitable for a distant room view may need extra detail before a close-up can show upholstery or joinery convincingly."],
        comparison: {
          caption: "What to define when comparing furniture CGI quotes",
          columns: ["Part of the brief", "What changes the work", "What to send"],
          rows: [
            ["Product modelling", "Shape, visible details and the condition of source files", "Dimensions, CAD files and reference photographs"],
            ["Materials and variants", "Fabric weave, grain, stitching, gloss and the number of finishes", "Approved samples, close-ups and a named finish list"],
            ["Views and roomsets", "Camera count, props, room design and styling", "A shot list and the intended look of each scene"],
            ["Delivery and reviews", "Resolution, crops, animation and changes to the agreed brief", "Channels, sizes, review contact and deadline"],
          ],
        },
      },
      {
        heading: "Our pricing and price-match promise",
        paragraphs: [serviceOffer.pricing.text, "A comparable quote should cover the same products, finishes, image count, styling, review stages, turnaround and usage. Identify whether modelling, source-file handover or future updates are included. Share those details with your enquiry and we can confirm the matched scope and price together before production."],
      },
      {
        heading: "24–48-hour delivery: discuss your deadline",
        paragraphs: [serviceOffer.delivery.text, "For an urgent brief, identify the images needed for the immediate launch and any outputs that can follow. Current dimensions, approved finishes and one person gathering feedback help us assess the request. A past quick delivery does not establish the timing for a new range, roomset or interactive experience."],
      },
      {
        heading: "Customisation and reviews belong in the brief",
        paragraphs: [serviceOffer.customisation.text, "Choose the product geometry and camera views first, then review materials, lighting and styling before final output. If the design changes during production, tell us which images are affected. We can agree the effect on the scope and schedule before making further changes."],
      },
      {
        heading: "Send a brief we can quote clearly",
        paragraphs: ["You do not need every production detail resolved before getting in touch. Send what is available, explain the intended use and identify the open decisions. We will help turn that information into an agreed image set and quote."],
        bullets: ["Product names, dimensions and available files.", "Finish variants and the views required for each piece.", "Roomset references and brand direction, if applicable.", "Image sizes, usage and deadline.", "A lower comparable quote if you would like us to match it."],
      },
    ],
  },
  {
    slug: "product-cgi-vs-photography",
    title: "Product CGI or photography for your next range?",
    excerpt: "Compare CGI and photography for product launches, furniture ranges and finish variants. Choose around samples, materials, image count and future updates.",
    publishDate: "2026-12-13", author: "Fireball Studios", category: "Furniture & products",
    image: "images/projects/5/5.2.webp",
    content: [
      {
        heading: "Start with the product and the evidence you have",
        paragraphs: [
          "Product CGI creates an image from a 3D model, digital materials and a lighting setup. Photography records a physical product in a real setting or studio. Both need careful art direction and reliable reference material. The right approach depends on what exists, what must be shown and how the images will be used.",
          "A finished physical sample can be valuable when its natural variation or handmade character is central to the story. CGI can be useful before manufacture or when a range needs many controlled views and finish combinations. A launch can use both: photography to document the physical piece and CGI to present additional approved options.",
        ],
      },
      {
        heading: "Compare the practical requirements",
        paragraphs: ["Compare the total production brief, including preparation and future changes. Neither method is automatically cheaper for every job; the number of products, the available assets and the required detail change the balance."],
        comparison: {
          caption: "Product CGI and photography: practical differences",
          columns: ["Requirement", "Product CGI", "Product photography"],
          rows: [
            ["Starting material", "Dimensions, drawings or models, with finish references", "A physical product and a suitable capture setup"],
            ["Finish variants", "Prepare and approve digital materials for each option", "Photograph the samples or agree appropriate retouching"],
            ["Lifestyle setting", "Model and style the environment around the product", "Source a set or location, props and product logistics"],
            ["Later changes", "Update the approved model or scene, then render again", "Assess retouching, new samples or a further shoot"],
            ["Material confidence", "Review against approved references and samples", "Capture the real surface, with lighting and colour management"],
          ],
        },
      },
      {
        heading: "When multiple finishes favour a reusable model",
        paragraphs: [
          "A furniture range may share the same geometry across several fabrics or timber finishes. Once the model and camera setup are approved, CGI can retain those proportions and viewpoints across the variations. Each material still needs references and review: changing a colour does not resolve weave scale, seams, grain direction or gloss.",
          "Plan a representative image before producing the full set. Check the detail at the size a buyer will see on a product page as well as at full resolution. Confirm crop, shadow, background and naming conventions so the finished assets remain consistent when the catalogue grows.",
        ],
      },
      {
        heading: "When photography can be the better starting point",
        paragraphs: [
          "Photography is useful when you need a record of the actual finished object, including distinctive wear, irregular texture or one-off craft details. An available product and a simple shoot can also be a sensible choice when only a small number of images is required. CGI should be assessed against that brief rather than assumed to replace every shoot.",
          "Reference photographs are useful even when the final images will be CGI. They help explain construction, material response and small features that drawings may not show. For an unbuilt product, agree how unconfirmed details will be presented and who approves them.",
        ],
      },
      {
        heading: "Build an image family around the buying decision",
        paragraphs: ["For a chair, a studio view might establish the silhouette, a roomset might explain scale and a detail view might show the upholstery. Fireball’s lounge-chair studio study uses studio and interior settings to explore that relationship. It is an example of our visual approach, not a claim about a client’s sales results."],
        bullets: ["Choose the main product view and the details a buyer needs to inspect.", "List the finish variants and channel-specific crops.", "Identify which future updates should reuse the same scene.", "Agree whether animation or interactive choices serve a separate purpose."],
      },
      {
        heading: "Discuss the scope, customisation and quote",
        paragraphs: ["Fireball provides Product CGI with full customisation support for the agreed brief. Send the product references, required views and launch date. We aim to provide the best rate in the market and will match a lower comparable quote for the same scope and deliverables.", serviceOffer.delivery.text],
      },
    ],
  },
  {
    slug: "360-property-tours-vs-real-time-walkthroughs",
    title: "360° property tours or real-time walkthroughs?",
    excerpt: "Compare fixed-viewpoint virtual show homes with freely navigable 3D walkthroughs, including buyer controls, device requirements, hosting and briefing needs.",
    publishDate: "2026-12-13", author: "Fireball Studios", category: "Property & architecture",
    image: "images/projects/3/3.5.webp",
    content: [
      {
        heading: "Two ways to explore an unbuilt property",
        paragraphs: [
          "A 360° property tour lets a viewer look around from selected viewpoints and move between them, usually through hotspots. A real-time 3D walkthrough can allow continuous movement through a modelled space. Both can support off-plan property marketing, but the controls, preparation and delivery requirements differ.",
          "Start with the decision your buyer needs to make. A tour through key rooms may explain layout and atmosphere well. A brief that needs free movement or material choices should define those interactions explicitly. Neither format automatically includes a unit selector, live availability or a connection to a sales database.",
        ],
      },
      {
        heading: "Compare the experience and its delivery",
        paragraphs: ["The table describes common approaches, not a fixed feature list. Confirm the behaviour on the chosen platform before production. A browser-delivered tour and a streamed real-time scene can both open through a link while having different hosting and network requirements."],
        comparison: {
          caption: "360° virtual tours and real-time property walkthroughs",
          columns: ["Decision", "360° tour", "Real-time walkthrough"],
          rows: [
            ["How buyers move", "Look around fixed viewpoints and follow room hotspots", "Move through the agreed navigable parts of a 3D scene"],
            ["Finish choices", "Additional approved views or linked options, if included", "Selectable materials or components, if built into the experience"],
            ["Production focus", "Viewpoint placement, panorama quality and room connections", "Scene preparation, navigation, interactions and performance"],
            ["Delivery", "A suitable web tour viewer and image hosting", "An agreed browser, application or streaming setup"],
            ["What to test", "Touch navigation, readable hotspots and loading", "Controls, device or network performance and scene limits"],
          ],
        },
      },
      {
        heading: "Plan a virtual show home around the buyer’s route",
        paragraphs: [
          "Choose the entrance, living spaces and features a buyer needs to understand. Use room names and simple navigation so someone can return to a previous view. Include a floor-plan reference where it helps orientation and make the enquiry route easy to find without ending the experience.",
          "For off-plan work, supply current drawings and mark which layouts and finishes are confirmed. A presentation can explain an unbuilt home without implying that every styled object is included in the sale. Agree the descriptions and any project-specific qualifications with the developer.",
        ],
      },
      {
        heading: "Scope devices, hosting and updates early",
        paragraphs: [
          "Identify whether the audience will use phones, laptops, a sales-suite display or a headset. Test the controls and loading on representative devices. A still-image alternative and readable project information keep the essential story available when a visitor cannot use the interactive version.",
          "Agree who hosts the experience, who maintains it and what happens when materials or layouts change. Streaming, platform subscriptions and integration work need their own scope where applicable. Ask about ownership and source-file handover separately from the finished marketing outputs.",
        ],
      },
      {
        heading: "Where a property digital twin fits",
        paragraphs: [
          "In marketing, digital twin is sometimes used to describe an explorable building model. A model connected to maintained property or operational information has additional requirements. Specify what data is needed, its source and who keeps it current; the visual format alone does not establish that connection.",
          "Fireball’s Interactive Residence is a studio study presented through original stills and a recording of its walkthrough and material choices. The website recording is not a live property platform. A live tour, plot selector or data integration is scoped around the requirements of a new project.",
        ],
      },
      {
        heading: "Bring a brief, a deadline and the choices that matter",
        paragraphs: ["Send current plans, available models, finish references, target devices and the interactions you need. Fireball provides full customisation support for the agreed project, including the visual and interactive choices in its scope. We aim to provide the best rate in the market and will match a lower comparable quote for the same scope and deliverables.", serviceOffer.delivery.text],
      },
    ],
  },
];

export const buyerGuideTopics: Readonly<Record<string, Omit<SeoPage, "route">>> = {
  "furniture-cgi-pricing": {
    title: "Furniture CGI Pricing & Price Matching",
    description: "What affects furniture CGI pricing? Compare modelling, roomsets, finish variants and delivery, with Fireball’s price-match promise and full customisation support.",
    primaryTopic: "furniture CGI pricing", relatedTerms: ["furniture rendering cost", "furniture CGI quote", "CGI price matching"],
    questions: ["What affects furniture CGI pricing?", "Can a furniture CGI quote be matched?"],
    directAnswer: "Furniture CGI pricing depends on source files, modelling detail, products, finishes, views, room styling and delivery requirements. Fireball will match a lower comparable quote for the same scope and deliverables. Send your image list and references for a tailored quote.",
    relatedLinks: [{ route: "services/furniture-cgi/", label: "Explore furniture CGI services" }, { route: "blog/furniture-visualisation-material-references/", label: "Prepare furniture material references" }, { route: "blog/product-cgi-vs-photography/", label: "Compare CGI and photography" }],
  },
  "product-cgi-vs-photography": {
    title: "Product CGI vs Photography: A Buyer’s Guide",
    description: "Compare product CGI and photography for physical samples, finish variants, lifestyle settings and future changes. Plan the right image set for your range.",
    primaryTopic: "product CGI vs photography", relatedTerms: ["product rendering vs photography", "furniture CGI", "ecommerce product imagery"],
    questions: ["When is CGI useful instead of product photography?", "Is CGI cheaper for multiple product variants?"],
    directAnswer: "Choose around the product, source material and required image set. CGI can help before manufacture and across approved finish variants; photography records a physical sample. Compare preparation, styling, review and future-update costs rather than assuming one method is always cheaper.",
    relatedLinks: [{ route: "services/product-cgi/", label: "Explore Product CGI services" }, { route: "services/furniture-cgi/", label: "Furniture CGI and roomset services" }, { route: "projects/lounge-chair-study/", label: "See the studio and lifestyle chair study" }, { route: "blog/furniture-cgi-pricing/", label: "Plan a comparable CGI quote" }],
  },
  "360-property-tours-vs-real-time-walkthroughs": {
    title: "360° Property Tours vs Real-Time 3D Walkthroughs",
    description: "Compare 360° virtual show homes and real-time property walkthroughs: navigation, finish choices, devices, hosting and what to include in your brief.",
    primaryTopic: "360 property tours vs real-time walkthroughs", relatedTerms: ["virtual show homes", "off-plan property virtual tours", "interactive property visualisation"],
    questions: ["How does a 360 tour differ from a real-time walkthrough?", "What should a virtual show home brief cover?"],
    directAnswer: "A 360° tour connects selected panoramic viewpoints; a real-time walkthrough can allow continuous movement through an agreed 3D scene. Choose around the buyer’s required controls, target devices, hosting and maintenance. Material choices and live data are separately defined features.",
    relatedLinks: [{ route: "services/interactive-property-visualisation/", label: "Explore interactive property visualisation" }, { route: "blog/how-to-brief-a-property-visualisation/", label: "Prepare a virtual show home brief" }, { route: "projects/interactive-residence/", label: "Watch the recorded residence study" }],
  },
};
