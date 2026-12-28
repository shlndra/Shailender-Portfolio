/**
 * ============================================================================
 * RESOURCES & LINKTREE DATA — Edit this single file to add or update links!
 * ============================================================================
 * Every change pushed to `main` automatically deploys to BOTH:
 *   - https://shailender.live/#resources   (Homepage section)
 *   - https://shailender.live/links        (Standalone mobile-first Linktree)
 *
 * HOW TO ADD A NEW RESOURCE:
 * Copy any object inside `resourcesData` below and update its fields:
 *
 *   {
 *     id: "unique-slug",                  // Short unique ID (used for anchors)
 *     title: "Resource Title",            // Display name shown on the card
 *     description: "One-line summary...", // Brief explanation of what's inside
 *     category: "Notes",                  // e.g. "Resume", "Certificates", "AI & ML", "Guides", "Code", "Links", "Notes"
 *     type: "PDF",                        // Badge text: "PDF", "Google Drive", "GitHub", "Article", "Web App", "ZIP", etc.
 *     url: "/resources/my-notes.pdf",     // Local file in public/resources/ OR full https:// URL
 *     isDownload: true,                   // true = Download button (triggers `download` for local files or direct download links)
 *     filename: "my-notes.pdf",           // Optional filename when downloading local files
 *     actionLabel: "Download PDF",        // Optional button label (defaults to "Download" or "Open Link")
 *     secondaryUrl: "",                   // Optional extra button URL (e.g. GitHub source repo)
 *     secondaryLabel: "Source",           // Optional label for secondaryUrl
 *     icon: "file-text",                  // "file-text" | "folder" | "github" | "globe" | "book" | "sparkles" | "code" | "link" | "download"
 *     featured: false,                    // true = pinned first with Featured badge
 *     dateAdded: "Dec 2026"               // Optional label shown on the card
 *   }
 *
 * TIPS:
 * - For files hosted in this repo: drop the file into `public/resources/` and set `url: "/resources/<file>"`.
 * - For Google Drive direct downloads: use `https://drive.google.com/uc?export=download&id=YOUR_FILE_ID`.
 * - New categories automatically appear as filter tabs on both `/#resources` and `/links`.
 */

export const resourcesMeta = {
  eyebrow: "Resources & Quick Links",
  headingStart: "Downloads &",
  headingHighlight: "Resource Hub",
  subtitle:
    "All my verified resumes, credentials, technical guides, live apps, and downloadable resources in one place — built to share directly from my bio.",
  bioTagline: "B.Tech CSE (AI & ML) • Software Engineer • Full Stack Builder",
  bioDescription:
    "Download my resume, explore technical guides & credentials, or jump straight into live projects.",
  linksPath: "/links",
};

export const resourcesData = [
  {
    id: "dec-2026-big4-ai-war-cheat-sheet-2027",
    title: "Big-4 AI Cheat Sheet (2027 Edition)",
    description:
      "Colorful 2-page visual cheat sheet comparing all 4 major December 2026 AI drops: OpenAI GPT-6.3 Astra + Skydive (Dec 11), Anthropic Claude Opus 5.6 & free-default Sonnet 5.6 (Dec 21), Google Gemini 4 Live (Dec 2) & Gemini Helium (Dec 18), and Meta Apache 2.0 Muse Glimmer 1.5 30B (Dec 18) — with pricing chart, pick-your-AI matrix, copy-paste prompts, and official portal links.",
    category: "Guides",
    type: "PDF",
    url: "/resources/dec-2026-big4-ai-war-cheat-sheet-2027.pdf",
    isDownload: true,
    filename: "dec-2026-big4-ai-war-cheat-sheet-2027.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "up-pharmacy-fsda-website-qr-compliance-guide",
    title: "UP Pharmacy Website & QR Rule Guide",
    description:
      "Scannable 2-page visual compliance checklist for Uttar Pradesh pharmacy, medical store, and chemist owners covering UP FSDA Circular FSDA/OC/2026-27/3208 (login-free public website, Form 20/21, pharmacist photo & UPPC reg, weekly stock list, counter QR standee), extra hospital PTR/PTC disclosure rules, core Drugs Rules (10/15 sq m, 5-yr retention, Schedule H1 3-yr log), national CCTV draft G.S.R. 791(E), official portals, and budget custom website contact.",
    category: "Guides",
    type: "PDF",
    url: "/resources/up-pharmacy-fsda-website-qr-compliance-guide.pdf",
    isDownload: true,
    filename: "up-pharmacy-fsda-website-qr-compliance-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "pm-security-spg-to-ai-data-guard-guide",
    title: "SPG-Style AI Data Shield Playbook",
    description:
      "Colorful 2-page visual explainer mapping India's publicly documented PM/SPG multi-layer security model (SPG Act 1988, Advance Security Liaison, concentric cordons, jammers, decoys) directly onto personal online data security using free AI tools, passkeys, phishing prompts, backups, and official India cyber helplines (1930, cybercrime.gov.in, CERT-In).",
    category: "Guides",
    type: "PDF",
    url: "/resources/pm-security-spg-to-ai-data-guard-guide.pdf",
    isDownload: true,
    filename: "pm-security-spg-to-ai-data-guard-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "india-no1-ai-hub-free-skills-playbook",
    title: "India #1 AI Hub — ₹0 Skills Playbook",
    description:
      "Colorful 2-page visual playbook breaking down CBRE's December 2026 report crowning India #1 in global AI talent (729,100 professionals, beating US & China), Bengaluru's 1.7x lead over Silicon Valley at ~1/6th average pay, 6 free certified AI learning platforms, GCC hub table, and copy-paste global pitch templates.",
    category: "Guides",
    type: "PDF",
    url: "/resources/india-no1-ai-hub-free-skills-playbook.pdf",
    isDownload: true,
    filename: "india-no1-ai-hub-free-skills-playbook.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "india-upi-for-messaging-whatsapp-arattai-guide",
    title: "UPI for Messaging — Draft Explained",
    description:
      "Colorful 2-page visual explainer unpacking MeitY's Dec 24, 2026 2,140-page Online Safety Consultation Paper proposing 'UPI for Messaging' cross-app interoperability (WhatsApp, Zoho Arattai, Telegram, Signal), the E2EE privacy debate, Jan 31, 2027 public feedback deadline, copy-paste MyGov template, and clickable official links.",
    category: "Guides",
    type: "PDF",
    url: "/resources/india-upi-for-messaging-whatsapp-arattai-guide.pdf",
    isDownload: true,
    filename: "india-upi-for-messaging-whatsapp-arattai-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "job-hunter-platforms-and-10-hr-email-kit",
    title: "Job Hunter Playbook — 10 Apps + HR Kit",
    description:
      "Colorful 2-page visual job hunting playbook covering all 10 top Indian job platforms (Naukri, LinkedIn, Indeed, Foundit, Instahyre, Cutshort, Wellfound, Internshala, Apna, Glassdoor), city-wise direct search links for 6 hubs, ethical 5-minute blueprint to find 10 verified HR emails in your city, anti-scam rules, verified corporate career portals, and 2 copy-paste cold email templates.",
    category: "Guides",
    type: "PDF",
    url: "/resources/job-hunter-platforms-and-10-hr-email-kit.pdf",
    isDownload: true,
    filename: "job-hunter-platforms-and-10-hr-email-kit.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "starlink-india-price-truth-and-jio-airtel-guide",
    title: "Starlink India — Price Leak Truth",
    description:
      "Colorful 2-page visual guide unpacking Starlink India's leaked ₹8,600/mo & ₹34,000 kit listing (clarified as dummy test data by VP Lauren Dreyer), comparing satellite vs JioFiber/AirFiber & Airtel Xstream, Jio/Airtel partnerships, FAQs, and clickable official links.",
    category: "Guides",
    type: "PDF",
    url: "/resources/starlink-india-price-truth-and-jio-airtel-guide.pdf",
    isDownload: true,
    filename: "starlink-india-price-truth-and-jio-airtel-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "dec31-2026-india-deadlines-checklist",
    title: "Dec 31, 2026 — Save ₹5,075 Checklist",
    description:
      "Colorful 2-page visual checklist covering India's December 31, 2026 deadlines: UIDAI Aadhaar App free email update (save ₹75), belated/revised ITR AY 2026–27 (avoid ₹1,000–₹5,000 fee), PAN-Aadhaar link status check, fee comparison bar chart, FAQs, and clickable official links.",
    category: "Guides",
    type: "PDF",
    url: "/resources/dec31-2026-india-deadlines-checklist.pdf",
    isDownload: true,
    filename: "dec31-2026-india-deadlines-checklist.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "india-chatgpt-2026-free-prompts-playbook",
    title: "ChatGPT 2026 — India #1 Playbook",
    description:
      "Attractive 2-page visual playbook breaking down OpenAI's official 2026 in ChatGPT India stats (#1 globally, 7x Voice surge, 1B+ images in April, 1 in 4 file analysis, 90%+ free) plus ready copy-paste prompts for interviews, PDFs, study, and coding.",
    category: "Guides",
    type: "PDF",
    url: "/resources/india-chatgpt-2026-free-prompts-playbook.pdf",
    isDownload: true,
    filename: "india-chatgpt-2026-free-prompts-playbook.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "iphone-appstore-newyear-apk-safety-guide",
    title: "iPhone & Android Scam Shield (2027)",
    description:
      "Attractive 2-page visual phone safety playbook covering MHA I4C's December 2026 iPhone App Store dual-identity warning, ₹133 Cr fake APK crackdown stats, New Year greeting APK defense, 10-second WhatsApp AI Scam Alert setup, emergency 1930 checklist, and clickable official links.",
    category: "Guides",
    type: "PDF",
    url: "/resources/iphone-appstore-newyear-apk-safety-guide.pdf",
    isDownload: true,
    filename: "iphone-appstore-newyear-apk-safety-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "india-jan1-2027-phone-bank-rules-guide",
    title: "Jan 1, 2027 — 3 New Phone & Bank Rules",
    description:
      "Attractive 2-page visual cheat sheet covering India's January 1, 2027 rules: DoT SIM-binding for WhatsApp/Telegram/Signal/Snapchat, RBI ≤₹500 SMS alert table (HDFC, ICICI, Canara), e-commerce dark-pattern rules, 3-minute setup checklist, FAQs, and clickable official links.",
    category: "Guides",
    type: "PDF",
    url: "/resources/india-jan1-2027-phone-bank-rules-guide.pdf",
    isDownload: true,
    filename: "india-jan1-2027-phone-bank-rules-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "swiggy-zomato-hidden-fees-checklist",
    title: "Zomato & Swiggy Hidden Fees",
    description:
      "Attractive 2-page visual cheat sheet breaking down the Dec 2026 Rajya Sabha Zomato & Swiggy debate (₹1–2 → ₹15 platform fee, 25–30% commission), ₹200 vs ₹318 visual bar chart, 6 dark patterns, clickable comparison/complaint links, and copy-paste dispute scripts.",
    category: "Guides",
    type: "PDF",
    url: "/resources/swiggy-zomato-hidden-fees-checklist.pdf",
    isDownload: true,
    filename: "swiggy-zomato-hidden-fees-checklist.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "upi-dec31-cap-and-scam-safety-guide",
    title: "UPI Dec 31 Cap — Truth & Anti-Scam Sheet",
    description:
      "Attractive 2-page visual cheat sheet on NPCI's Dec 31, 2026 30% UPI market share cap: visual share bar chart (PhonePe 44.9%, GPay 31.4%, Paytm 7.9%, Navi 5.5%), myth vs reality, 5 fake KYC / AI voice scam traps, clickable NPCI/RBI/1930 links, and WhatsApp family forward.",
    category: "Guides",
    type: "PDF",
    url: "/resources/upi-dec31-cap-and-scam-safety-guide.pdf",
    isDownload: true,
    filename: "upi-dec31-cap-and-scam-safety-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "gemini-connected-apps-india-guide",
    title: "Google Gemini Connected Apps India — 60s Setup Guide",
    description:
      "Step-by-step setup guide for Google's Connected Apps in India (Dec 22, 2026): all 8 supported apps, how @mentions work, live ₹ cart building, why Blinkit isn't here yet, and safe checkout rules.",
    category: "Guides",
    type: "PDF",
    url: "/resources/gemini-connected-apps-india-guide.pdf",
    isDownload: true,
    filename: "gemini-connected-apps-india-guide.pdf",
    actionLabel: "Download Free Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "opus-5-5-vs-5-6-comparison-guide",
    title: "Claude Opus 5.5 vs 5.6 — Cheat Sheet & Upgrade Guide",
    description:
      "Side-by-side Claude Opus 5.5 vs 5.6 comparison cheat sheet: BenchCAD 2.1, FrontierCode 2.0, Terminal-Bench 4.1, OSWorld 2.1, API pricing, safety fallbacks, and migration checklist.",
    category: "Guides",
    type: "PDF",
    url: "/resources/opus-5-5-vs-5-6-comparison-guide.pdf",
    isDownload: true,
    filename: "opus-5-5-vs-5-6-comparison-guide.pdf",
    actionLabel: "Download Free Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "real-vs-ai-checker-and-builder-guide",
    title: "Real vs AI Viral Image Checker + ₹0 AI Skills Guide",
    description:
      "60-second workflow to verify whether a viral photo is real or AI-generated (Google Lens, SynthID Detector, Hive Moderation) plus a ₹0 roadmap to build 3 compounding AI skills.",
    category: "Guides",
    type: "PDF",
    url: "/resources/real-vs-ai-checker-and-builder-guide.pdf",
    isDownload: true,
    filename: "real-vs-ai-checker-and-builder-guide.pdf",
    actionLabel: "Download Free Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "create-games-with-ai-playbook",
    title: "How to Create Games Using AI (₹0 Starter Playbook)",
    description:
      "Step-by-step beginner-to-indie guide to building games with AI: Rosebud AI, Meshy 3D, Godot + Cursor, Unity Personal, Suno audio rules, and Google Genie 4 world models — with prompts and licensing warnings.",
    category: "Guides",
    type: "PDF",
    url: "/resources/create-games-with-ai-playbook.pdf",
    isDownload: true,
    filename: "create-games-with-ai-playbook.pdf",
    actionLabel: "Download Game Dev Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "ai-zero-to-advance-free-roadmap",
    title: "AI Zero → Advance Free Roadmap (₹0 Complete Guide)",
    description:
      "Step-by-step 5-level free AI learning roadmap from absolute zero (no coding) through Python, Deep Learning, LLMs/RAG, and production Agentic AI — including 5 verified free certificates, weekly study plan, and starter prompts.",
    category: "Guides",
    type: "PDF",
    url: "/resources/ai-zero-to-advance-free-roadmap.pdf",
    isDownload: true,
    filename: "ai-zero-to-advance-free-roadmap.pdf",
    actionLabel: "Download Free Roadmap",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "bigg-boss-ai-agent-squad-guide",
    title: "Build Your Free AI Agent Squad (Bigg Boss 20 Edition)",
    description:
      "Free hands-on roadmap inspired by our Bigg Boss 20 AI Agent Squad Reel: official free links for Google AI Studio, DeepLearning.AI free videos, Hugging Face AI Agents Course (free certificate), Microsoft's 18-lesson GitHub repo, and Google × Kaggle 5-Day Agents Intensive.",
    category: "Guides",
    type: "PDF",
    url: "/resources/bigg-boss-ai-agent-squad-guide.pdf",
    isDownload: true,
    filename: "bigg-boss-ai-agent-squad-guide.pdf",
    actionLabel: "Download Squad Guide",
    icon: "sparkles",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "bot-vs-ai-agent-practical-guide",
    title: "Bot vs AI Agent — Practical Builder's Guide",
    description:
      "Free educational PDF guide: 4-step Bot automation loop vs AI Agent architecture (Model + Tools + Memory), ethical rules against vote manipulation, and a starter blueprint to automate emails, inquiries, scheduling & reports.",
    category: "Guides",
    type: "PDF",
    url: "/resources/bot-vs-ai-agent-practical-guide.pdf",
    isDownload: true,
    filename: "bot-vs-ai-agent-practical-guide.pdf",
    actionLabel: "Download Guide",
    icon: "sparkles",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "learn-agentic-ai-free-guide",
    title: "How to Learn Agentic AI for FREE (Zero Paid Courses)",
    description:
      "Complete free roadmap to learn Agentic AI from zero: 4 verified industry-leading courses (including 1 free certificate), exact weekly schedule, honesty notes on free vs paid tiers, and ready-to-use prompts.",
    category: "Guides",
    type: "PDF",
    url: "/resources/learn-agentic-ai-free-guide.pdf",
    isDownload: true,
    filename: "learn-agentic-ai-free-guide.pdf",
    actionLabel: "Download Free Guide",
    icon: "sparkles",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "india-sovereign-ai-eka1-playbook",
    title: "India Sovereign AI & EKA-1 Playbook (2026–27)",
    description:
      "Free downloadable PDF playbook from our Reel: official EKA-1 links (Hugging Face & AIKosh), hybrid Mamba-2 + MoE breakdown, verified BCG/ADP India AI metrics, Jio-Accenture $480M summary, and starter prompts.",
    category: "Guides",
    type: "PDF",
    url: "/resources/india-sovereign-ai-eka1-playbook.pdf",
    isDownload: true,
    filename: "india-sovereign-ai-eka1-playbook.pdf",
    actionLabel: "Download Playbook",
    icon: "sparkles",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "ai-agent-2027-roadmap-guide",
    title: "AI Agent 2027 Roadmap — India Edition",
    description:
      "Free downloadable PDF roadmap from our Reel: verified OpenAI (4% -> 83%) and Tracxn Voice AI ($36M) India data, Chatbot vs Agent architecture breakdown, and a practical 30-day plan to build AI workflows.",
    category: "Guides",
    type: "PDF",
    url: "/resources/ai-agent-2027-roadmap-guide.pdf",
    isDownload: true,
    filename: "ai-agent-2027-roadmap-guide.pdf",
    actionLabel: "Download Guide",
    icon: "sparkles",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "meta-muse-ai-setup-guide",
    title: "Meta Muse AI — Complete Setup Guide",
    description:
      "Free downloadable PDF guide from our Reel: set up Meta Muse AI on iPhone, Android, WhatsApp, Mac & Windows, link Gmail/Calendar + ~20 India apps (Zomato, Swiggy, Blinkit, UPI), and configure Sentinel safety approvals.",
    category: "Guides",
    type: "PDF",
    url: "/resources/meta-muse-ai-setup-guide.pdf",
    isDownload: true,
    filename: "meta-muse-ai-setup-guide.pdf",
    actionLabel: "Download Guide",
    icon: "book",
    featured: true,
    dateAdded: "Dec 2026",
  },
  {
    id: "resume-pdf",
    title: "Shailender — Official Resume (PDF)",
    description:
      "Latest ATS-friendly resume covering AI/ML projects, Data Science internships, Velrix Core, and technical stack.",
    category: "Resume",
    type: "PDF",
    url: "/Shailender_Resume.pdf",
    isDownload: true,
    filename: "Shailender_Resume.pdf",
    actionLabel: "Download PDF",
    icon: "file-text",
    featured: true,
    dateAdded: "Updated Dec 2026",
  },
  {
    id: "certificates-drive",
    title: "Verified Certificates & Credentials",
    description:
      "Google Drive folder containing NVIDIA Academy GenAI, ISRO/IIRS (Grade A+), and university leadership certificates.",
    category: "Certificates",
    type: "Google Drive",
    url: "https://drive.google.com/drive/folders/1X9_riu_DRJz2M8WQvcGbVJbUFPYy5GcS",
    isDownload: false,
    actionLabel: "Open Folder",
    icon: "folder",
    featured: true,
    dateAdded: "Verified",
  },
  {
    id: "github-profile",
    title: "GitHub — Open-Source Code & Repos",
    description:
      "Source code for machine learning pipelines, web apps, NLP scripts, and engineering experiments.",
    category: "Code",
    type: "GitHub",
    url: "https://github.com/shlndra",
    isDownload: false,
    actionLabel: "Explore GitHub",
    icon: "github",
    featured: true,
    dateAdded: "Active",
  },
  {
    id: "the-verdict-demo",
    title: "The Verdict — AI Courtroom Simulator",
    description:
      "Live interactive courtroom advocacy simulator for India's criminal law framework (BNS, BNSS, BSA).",
    category: "AI & ML",
    type: "Web App",
    url: "https://the-verdict-eta.vercel.app",
    isDownload: false,
    actionLabel: "Launch App",
    icon: "sparkles",
    featured: false,
    dateAdded: "Live",
  },
  {
    id: "smartlane-demo",
    title: "SmartLane — Fleet & Hazard Telemetry",
    description:
      "Real-time transit safety and incident telemetry portal built with Node.js, Firebase streams, and WebSockets.",
    category: "Code",
    type: "Web App",
    url: "https://smart-lane-git-main-shlndras-projects.vercel.app",
    isDownload: false,
    actionLabel: "Open App",
    secondaryUrl: "https://github.com/shlndra/SmartLane",
    secondaryLabel: "Source",
    icon: "globe",
    featured: false,
    dateAdded: "Live",
  },
  {
    id: "dsa-guide-article",
    title: "DSA Learning Guide & Practice Mindset",
    description:
      "Article on overcoming early DSA blocks and building a disciplined algorithmic problem-solving system.",
    category: "Guides",
    type: "Article",
    url: "https://medium.com/@shlndra/my-struggle-with-dsa-failing-frustration-and-moving-forward-ed1ce2925ae1",
    isDownload: false,
    actionLabel: "Read Guide",
    icon: "book",
    featured: false,
    dateAdded: "July 2025",
  },
  {
    id: "ai-guide-article",
    title: "Why Learning AI Is Essential Today",
    description:
      "A practical breakdown of how students and developers can position themselves effectively in the AI era.",
    category: "AI & ML",
    type: "Article",
    url: "https://medium.com/@shlndra/why-learning-ai-is-essential-in-todays-world-0eeeac610c7b",
    isDownload: false,
    actionLabel: "Read Guide",
    icon: "book",
    featured: false,
    dateAdded: "August 2025",
  },
  {
    id: "velrix-core",
    title: "Velrix Core — Official E-Commerce Store",
    description:
      "My GST-registered, MSME-certified fashion e-commerce venture built with Node.js, Supabase, Razorpay, and BlueDart API.",
    category: "Links",
    type: "Website",
    url: "https://velrixcore.com",
    isDownload: false,
    actionLabel: "Visit Store",
    icon: "link",
    featured: false,
    dateAdded: "Venture",
  },
];
