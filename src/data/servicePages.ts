import type { Faq } from "./content";

export interface ServicePage {
  slug: string;
  name: string;
  title: string;
  description: string;
  audience: string;
  introduction: string;
  promise: string;
  projectSlug: string;
  studyTitle: string;
  studyText: string;
  studyPoints: string[];
  capabilities: { title: string; text: string }[];
  formats: { name: string; use: string; scope: string }[];
  terminology: { title: string; paragraphs: string[] };
  inputs: string[];
  costFactors: string[];
  faqs: Faq[];
  cta: string;
  guide: { route: string; label: string };
}

export const servicePages: readonly ServicePage[] = [
  {
    slug: "interactive-property-visualisation",
    name: "Interactive property visualisation",
    title: "Interactive Property Visualisation UK",
    description: "Interactive property visualisation, virtual show homes and architectural CGI for developers and architects. Explore Fireball Studios’ residential study.",
    audience: "For developers, architects & property marketing teams",
    introduction: "Let buyers explore a space before they step inside. Fireball Studios creates property CGI, walkthroughs and interactive presentations that make layouts, materials and design choices easier to understand.",
    promise: "From the first view to the finer details.",
    projectSlug: "interactive-residence",
    studyTitle: "A home, seen through its possibilities.",
    studyText: "The Interactive Residence is our residential studio study. The film records an interactive interior and its material options; the accompanying stills let you examine the space at your own pace. It shows the kind of visual decisions an off-plan property presentation can bring into a conversation.",
    studyPoints: ["Recorded interactive walkthrough", "Interior material-options demonstration", "Original residential CGI stills"],
    capabilities: [
      { title: "Explain the layout", text: "Help someone understand how rooms connect, where furniture sits and how a home feels from different viewpoints. Plan the presentation around the spaces a buyer needs to see." },
      { title: "Make finishes visible", text: "Bring timber, stone, fabric and colour references into the same scene. Agree which material choices a viewer can compare, so the experience answers a real design question." },
      { title: "Present an unbuilt space", text: "Give an off-plan launch a consistent visual language across property CGI, a walkthrough film and a virtual show home. Select the outputs around the website, sales meeting or campaign." },
    ],
    formats: [
      { name: "Architectural CGI", use: "A carefully composed view for a brochure, listing or campaign.", scope: "Agree the rooms, exterior views, lighting, resolution and image count." },
      { name: "Walkthrough animation", use: "A guided sequence that explains the journey through a space.", scope: "Agree the camera route, film length, aspect ratios and review stages." },
      { name: "360° virtual show home", use: "A presentation with chosen viewpoints that visitors can look around.", scope: "Agree the room connections, hotspots, navigation and viewing devices." },
      { name: "Real-time interactive walkthrough", use: "An experience in which the viewer explores or compares agreed options.", scope: "Plan movement, finish choices, device performance, hosting and handover together." },
    ],
    terminology: {
      title: "Digital twins: start with the information you need.",
      paragraphs: [
        "A digital twin represents a real place or asset alongside information about it. In property marketing, the term is also used for an explorable 3D building. A photorealistic walkthrough and a data-connected building model can look similar, but they have different briefs.",
        "Fireball’s service here focuses on visualisation and interactive presentation. For a digital twin brief, tell us what the model must represent, where its information comes from and how it needs to stay current. BIM data, measured survey accuracy, live availability and operational information each need their own assessment and agreed scope.",
        "For an off-plan sales presentation, a virtual show home or material configurator may be the right starting point. Choose the experience around the decision your audience needs to make, then agree any data connections separately.",
      ],
    },
    inputs: ["Current floor plans, elevations and any available 3D model", "Material schedules, finish references and unresolved design choices", "The audience, launch date and spaces you want to show", "Required interactions, target devices and intended hosting"],
    costFactors: ["The size and detail of the space, and the condition of source files", "The number of views, rooms, finish options and interactions", "Delivery formats, review rounds, hosting and future updates"],
    faqs: [
      { question: "What is interactive property visualisation?", answer: "It is a 3D presentation that lets someone explore a property or compare choices, rather than only watch a fixed film. Depending on the brief, this can mean a 360° virtual tour, a real-time walkthrough or a presentation with material options." },
      { question: "Can I try the residence demonstration on this page?", answer: "This page contains a recording of the interactive residence study, plus original still images. The recording is not a live walkthrough. For your project, we agree the interaction and delivery method during scoping." },
      { question: "Can we work from CAD or BIM files?", answer: "Share the files you have, along with current drawings and finish references. We review their suitability before agreeing modelling work. A source model may need preparation for rendering or interactive use; data retention and technical accuracy requirements should be stated in the brief." },
      { question: "Will a virtual show home work on phones?", answer: "The target devices are part of the brief. Browser delivery, a hosted real-time experience and a recorded film have different performance and hosting requirements. We agree the route, loading expectations and a useful fallback before production." },
      { question: "Can it include a plot selector or live availability?", answer: "Include those requirements when you enquire. A plot or unit selector needs structured property information, while live availability needs an agreed source of data and someone responsible for updates. These features require separate scoping; they are not part of the recorded residence study." },
      { question: "How much does interactive property visualisation cost?", answer: "The quote depends on the source material, scale of the scene, interactions, outputs and delivery setup. Send a short brief and the files available so we can agree the scope, review stages, schedule and price." },
    ],
    cta: "Discuss a property project",
    guide: { route: "blog/how-to-brief-a-property-visualisation/", label: "Prepare your property visualisation brief" },
  },
  {
    slug: "product-cgi",
    name: "Product CGI",
    title: "Product CGI & 3D Product Rendering UK",
    description: "Product CGI, furniture rendering and material visualisation for brands and manufacturers. Studio images, lifestyle scenes, animation and interactive options.",
    audience: "For product brands, furniture makers & manufacturers",
    introduction: "Show the form, the finish and the reason to look closer. Fireball Studios creates product CGI for studio imagery, lifestyle scenes and presentations that help people understand a product and its options.",
    promise: "One product. A considered set of views.",
    projectSlug: "lounge-chair-study",
    studyTitle: "The same chair. Two ways to see it.",
    studyText: "An Icon, Reimagined is our furniture CGI study. A lounge chair appears in a studio setting and a furnished interior, supported by a recording of its product-options demonstration. Together, the views show how an object’s finish and proportions read in isolation and in context.",
    studyPoints: ["Studio product rendering", "Lifestyle furniture visualisation", "Recorded material-options demonstration"],
    capabilities: [
      { title: "Show the product clearly", text: "Plan hero views and detail crops around what matters: silhouette, joints, texture, stitching or surface finish. Product rendering gives each view a deliberate camera, composition and lighting setup." },
      { title: "Put it in context", text: "Place furniture and products in a considered room or scene. Lifestyle CGI helps explain scale, use and atmosphere while keeping the approved product and materials consistent." },
      { title: "Make the options understandable", text: "Present colourways and finishes from comparable viewpoints. Where a buyer needs to choose, discuss a material configurator or 3D product presentation alongside the still images." },
    ],
    formats: [
      { name: "Studio product CGI", use: "Clear product views for catalogues, ecommerce and launch material.", scope: "Agree the background, camera angles, image sizes and detail views." },
      { name: "Lifestyle & furniture CGI", use: "Roomsets and compositions that show the product in context.", scope: "Agree the setting, styling, scale references and number of scenes." },
      { name: "Product animation", use: "Movement that introduces a product, reveals detail or compares options.", scope: "Agree the sequence, length, output formats and intended channels." },
      { name: "3D product configurator", use: "An interactive presentation of agreed colours, finishes or components.", scope: "Define the choices, valid combinations, controls, devices and integration." },
    ],
    terminology: {
      title: "Digital product twins and reusable 3D assets.",
      paragraphs: [
        "A digital product twin is a representation of a product connected to information about its real counterpart. For a visual campaign, a reusable 3D product model can supply stills, animation and finish variants without needing an operational data system.",
        "Start by agreeing the approved geometry, material references and the outputs you need. A model prepared for a close-up render may need a different level of detail for a browser configurator. We scope that preparation around the final use rather than assuming one file suits every channel.",
        "If your brief calls for a digital twin, augmented reality or an ecommerce configurator, describe the required data, platform and interactions. Source-file handover, integrations and future updates are agreed separately from the finished images.",
      ],
    },
    inputs: ["Product dimensions, CAD or 3D files, or clear reference photography", "Approved colourways, material samples and close-up finish references", "A shot list: studio views, lifestyle scenes, details or animation", "Your channels, required sizes, launch date and review contact"],
    costFactors: ["The modelling work and level of visible material detail", "The number of products, variants, views and styled scenes", "Animation, interactive choices, integration and delivery formats"],
    faqs: [
      { question: "What is Product CGI?", answer: "Product CGI uses a 3D model, materials, lighting and virtual cameras to create product images or animation. It can show a product in a studio setting, a lifestyle scene or different approved finishes, including before a physical sample is ready." },
      { question: "Do you create furniture CGI?", answer: "Yes. Our lounge-chair study shows furniture in studio and interior settings, with a recorded material-options demonstration. Share your furniture dimensions, finish references and required views when requesting a quote." },
      { question: "Can one model produce multiple colourways?", answer: "An approved model can support different material and colour variants. Each finish still needs reference material, lighting checks and approval. We agree the number of variants and outputs in the project scope." },
      { question: "How is a configurator different from a product animation?", answer: "An animation follows an agreed sequence. A configurator lets the viewer choose from defined options and see the result. The product study on this page shows a recording of that interaction; a live implementation needs its own controls, performance and integration scope." },
      { question: "Can CGI replace product photography?", answer: "CGI can be useful before manufacture, for many variants or for scenes that would be difficult to photograph. Photography can remain valuable for documenting a finished physical product. The right mix depends on your source references, accuracy requirements and campaign." },
      { question: "What affects the price and delivery time?", answer: "Modelling complexity, finish detail, image count, scene styling, variants and interaction all affect the quote. Send the available references and intended outputs; we agree the schedule, review stages, usage and delivery formats for your project." },
    ],
    cta: "Request a Product CGI quote",
    guide: { route: "blog/furniture-visualisation-material-references/", label: "Prepare product and furniture material references" },
  },
];

export const serviceRoute = (service: ServicePage) => `services/${service.slug}/`;
