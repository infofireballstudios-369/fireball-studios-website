import type { Faq } from "./content";

/** Commercial statements supplied by the studio owner on 13 December 2026. */
export const serviceOffer = {
  pricing: {
    title: "Best-rate pricing. A price-match promise.",
    text: "We aim to provide the best rate in the market and will match a lower comparable quote for the same scope and deliverables. Share your brief and quote so we can compare the work, review stages and final outputs together.",
  },
  delivery: {
    title: "Past projects delivered in 24–48 hours.",
    text: "We have delivered projects within 24–48 hours in the past. Your turnaround depends on the scope, available source files, feedback and studio availability. Tell us your deadline; we will confirm a realistic schedule before you book.",
  },
  customisation: {
    title: "Full customisation support.",
    text: "Full customisation support is provided for your project. We work with you on materials, colours, styling, camera views and the outputs you need, with interactions where included in the brief. Customisation, review rounds and any scope changes are agreed together.",
  },
} as const;

export const serviceOfferFaqs: Faq[] = [
  { question: "Will you match another studio’s price?", answer: serviceOffer.pricing.text },
  { question: "Can you deliver within 24–48 hours?", answer: serviceOffer.delivery.text },
  { question: "Is full customisation support included?", answer: serviceOffer.customisation.text },
];
