/**
 * Publication dates and durations verified against Vimeo's public video metadata
 * on 12 December 2026: https://vimeo.com/api/v2/video/{id}.json.
 * The response has no timezone offset, so preserve the publication date only.
 * These are original upload dates, not the website redesign or crawl dates.
 */
export const videoMetadata: Readonly<Record<string, { uploadDate: string; duration: string }>> = {
  "1243948791": { uploadDate: "2026-11-05", duration: "PT3S" },
  "1243948789": { uploadDate: "2026-11-05", duration: "PT5S" },
  "1243951425": { uploadDate: "2026-11-05", duration: "PT33S" },
  "1243948790": { uploadDate: "2026-11-05", duration: "PT45S" },
  "1243948881": { uploadDate: "2026-11-05", duration: "PT80S" },
  "1243948923": { uploadDate: "2026-11-05", duration: "PT15S" },
};
