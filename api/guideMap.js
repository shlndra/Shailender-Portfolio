/**
 * Auto-synced Reel -> Guide PDF registry for `/api/ig-webhook`.
 * Updated automatically by `scripts/add_portfolio_guide.py` whenever a new
 * Reel with a guide is generated or published.
 */

export const IG_HANDLE = "@velrixcoreai";
export const LINKS_URL = "https://shailender.live/links";
export const DEFAULT_GUIDE_ID = "meta-muse-ai-setup-guide";

export const guidesById = {
  "meta-muse-ai-setup-guide": {
    "id": "meta-muse-ai-setup-guide",
    "title": "Meta Muse AI — Complete Setup Guide",
    "keyword": "guide",
    "pdfUrl": "https://shailender.live/resources/meta-muse-ai-setup-guide.pdf"
  }
};

export const mediaToGuideId = {
  "18184320139431949": "meta-muse-ai-setup-guide"
};
