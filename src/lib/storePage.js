// Store page ka saara content yahan — page aur prerender dono isi se padhte hain.
// Naya product add karna ho to PRODUCTS array me ek object aur `image` public/ me daal dein.

import { SEED_BLOGS } from "./seed.js";

export const PRODUCTS = [
  {
    id: "damdar-fitness",
    name: "दमदार फिटनेस",
    nameEn: "47-Page Hindi Fitness, Protein & Home Workout Guide",
    badge: "New · Launch price",
    category: "Digital ebook",
    price: 99,
    compareAtPrice: null,
    currency: "INR",
    checkoutUrl: "https://payhip.com/b/5uZBm",
    landingUrl: "/store/damdar-fitness",
    buyCta: "Buy now",
    cta: "Buy now",
    tagline:
      "प्राकृतिक प्रोटीन गाइड, डाइट प्लान और घर पर वर्कआउट की 47 पेज की संपूर्ण हिंदी पुस्तक।",
    description:
      "दमदार फिटनेस एक व्यावहारिक हिंदी फिटनेस गाइड है — 47 पेज और आसान भाषा में। " +
      "इसमें प्राकृतिक प्रोटीन के स्रोत, प्रोटीन चार्ट, 7 दिन का शाकाहारी और हाई-प्रोटीन " +
      "डाइट प्लान, घर पर बिना उपकरण वर्कआउट, 4 सप्ताह की कसरत योजना, नींद-पानी-सप्लीमेंट " +
      "की सही जानकारी, आम मिथकों का सच और 30 दिन का ट्रैकर शामिल है।",
    image: "/store/damdar-fitness/damdar-fitness-cover.webp",
    banner: "/store/damdar-fitness/damdar-fitness-banner.webp",
    alt: "दमदार फिटनेस — प्राकृतिक प्रोटीन गाइड, डाइट प्लान और घर पर वर्कआउट की हिंदी पुस्तक",
    previews: [
      {
        src: "/previews/damdar-fitness/page-1.webp",
        label: "Cover",
        alt: "दमदार फिटनेस — 47 पेज की हिंदी फिटनेस पुस्तक का कवर",
      },
      {
        src: "/previews/damdar-fitness/page-2.webp",
        label: "Protein chart",
        alt: "दमदार फिटनेस — प्रोटीन चार्ट और स्मार्ट जोड़ियाँ sample page",
      },
      {
        src: "/previews/damdar-fitness/page-3.webp",
        label: "7-day diet plan",
        alt: "दमदार फिटनेस — 7 दिन का शाकाहारी डाइट प्लान sample page",
      },
      {
        src: "/previews/damdar-fitness/page-4.webp",
        label: "4-week workout",
        alt: "दमदार फिटनेस — 4 सप्ताह की घर पर कसरत योजना sample page",
      },
    ],
    includes: [
      "47 पेज की PDF ई-बुक",
      "प्राकृतिक प्रोटीन गाइड — शाकाहारी और नॉन-वेज",
      "प्रोटीन चार्ट + स्मार्ट जोड़ियाँ",
      "7 दिन का शाकाहारी और मसल डाइट प्लान",
      "घर पर 4 सप्ताह की कसरत योजना",
      "नींद, पानी, सप्लीमेंट और मिथकों का सच",
      "बोनस: 30 दिन का ट्रैकर + नोट्स",
    ],
    specs: [
      { label: "Format", value: "Digital ebook (PDF, 47 pages)" },
      { label: "Language", value: "Hindi" },
      { label: "Level", value: "Beginner / home workout" },
      { label: "Delivery", value: "Instant download via Payhip" },
      { label: "Price", value: "₹99 (one-time)" },
    ],
  },
  {
    id: "ai-se-kamai-50-tarike",
    name: "AI से कमाई के 50 व्यावहारिक तरीके",
    nameEn: "50 Practical Ways to Earn with AI",
    badge: "Available now",
    category: "Digital ebook",
    price: 99,
    compareAtPrice: null,
    currency: "INR",
    checkoutUrl: "https://payhip.com/b/bGrd8",
    buyCta: "Buy now",
    cta: "Buy now",
    tagline: "50 AI tools, 50 ready prompts and a 30-day plan — in plain Hindi.",
    description:
      "A practical Hindi ebook for anyone who wants to earn with AI — not just read about it. " +
      "It covers 50 AI tools with real use cases, 50 copy-ready prompts, 3 illustrative case " +
      "studies and a 30-day action plan you can follow step by step.",
    image: "/ai-se-kamai-50-tarike-banner.webp",
    alt: "AI से कमाई के 50 व्यावहारिक तरीके — HoshiyarTech Hindi AI ebook cover",
    previews: [
      { src: "/previews/ai-ebook/page-1.webp", label: "Cover", alt: "AI ebook cover page" },
      { src: "/previews/ai-ebook/page-2.webp", label: "Contents", alt: "AI ebook contents and disclaimer page" },
      { src: "/previews/ai-ebook/page-3.webp", label: "Chapter 1", alt: "AI ebook chapter 1 sample page" },
      { src: "/previews/ai-ebook/page-4.webp", label: "7-day plan", alt: "AI ebook 7-day skill and niche plan sample page" },
    ],
    includes: [
      "50 AI tools with practical use cases",
      "50 ready-to-use prompts",
      "3 illustrative case studies",
      "30-day action plan",
      "1-page action checklist",
      "Hindi, beginner to advanced",
    ],
    specs: [
      { label: "Format", value: "Digital ebook (PDF)" },
      { label: "Language", value: "Hindi" },
      { label: "Level", value: "Beginner to advanced" },
      { label: "Delivery", value: "Instant download via Payhip" },
      { label: "Price", value: "₹99 (one-time)" },
    ],
  },
  {
    id: "personal-finance-made-simple",
    name: "Personal Finance, Made Simple",
    nameEn: "Budgeting, Saving, Debt & Money Management Guide for Beginners",
    badge: "Available now",
    category: "Digital ebook",
    price: 99,
    compareAtPrice: null,
    currency: "INR",
    checkoutUrl: "https://payhip.com/b/ubMgX",
    buyCta: "Buy now",
    cta: "Buy now",
    tagline: "A beginner-friendly guide to budgeting, saving, debt and better money habits.",
    description:
      "A practical, plain-English guide to taking control of your money. Learn how to build a " +
      "budget that actually works, save consistently, pay down debt, understand credit and start " +
      "investing — with simple examples, a 30-day money reset and printable worksheets.",
    image: "/store-personal-finance.webp",
    alt: "Personal Finance, Made Simple — budgeting, saving, debt and money management guide for beginners",
    previews: [
      { src: "/previews/personal-finance/page-1.webp?v=3", label: "Roadmap", alt: "Personal Finance, Made Simple roadmap page sample" },
      { src: "/previews/personal-finance/page-2.webp?v=3", label: "Money picture", alt: "Personal Finance money picture and net worth sample page" },
      { src: "/previews/personal-finance/page-3.webp?v=3", label: "Budgeting", alt: "Personal Finance 50/30/20 budgeting sample page" },
      { src: "/previews/personal-finance/page-4.webp?v=3", label: "Cash flow", alt: "Personal Finance track spending and cash flow sample page" },
    ],
    includes: [
      "Budgeting basics and a simple spending plan",
      "Saving strategies and emergency fund steps",
      "Debt payoff methods: snowball & avalanche",
      "Credit basics and smart borrowing",
      "Beginner investing and scam protection",
      "30-day money reset + 4 printable worksheets",
    ],
    specs: [
      { label: "Format", value: "Digital ebook (PDF, 17 pages)" },
      { label: "Language", value: "English" },
      { label: "Level", value: "Beginner" },
      { label: "Delivery", value: "Instant download via Payhip" },
      { label: "Price", value: "₹99 (one-time)" },
    ],
  },
  {
    id: "canva-template-bundle",
    name: "Social Media Canva Template Bundle",
    nameEn: "30 editable templates for Instagram, stories and YouTube",
    badge: "Available now",
    category: "Digital templates",
    price: 30,
    compareAtPrice: 99,
    currency: "INR",
    checkoutUrl: "https://payhip.com/b/xqEXO",
    buyCta: "Buy now",
    cta: "Buy now",
    tagline: "30 editable Canva-ready templates for Instagram, Facebook and YouTube.",
    description:
      "A bundle of 30 ready-to-customise PPTX templates for creators and small businesses. " +
      "Import them into Canva, swap the text, colours and photos, and publish — no design " +
      "skills required.",
    image: "/store-canva-bundle.webp",
    alt: "HoshiyarTech Social Media Canva Template Bundle — 30 editable templates for Instagram, stories and YouTube",
    previews: [
      { src: "/previews/canva/template-1.webp?v=2", label: "Instagram posts", alt: "Canva template sample — Instagram post templates" },
      { src: "/previews/canva/template-2.webp?v=2", label: "Stories", alt: "Canva template sample — Instagram story templates" },
      { src: "/previews/canva/template-3.webp?v=2", label: "YouTube", alt: "Canva template sample — YouTube thumbnail templates" },
      { src: "/previews/canva/template-4.webp?v=2", label: "Business", alt: "Canva template sample — business promotion templates" },
    ],
    includes: [
      "12 social media feed templates",
      "10 Instagram story templates",
      "8 YouTube thumbnail templates",
      "Quick-start PDF guide",
      "Personal & commercial licence",
    ],
    specs: [
      { label: "Format", value: "PPTX files + PDF guide" },
      { label: "Works with", value: "Free Canva account (Pro optional)" },
      { label: "Licence", value: "Personal & commercial use" },
      { label: "Delivery", value: "Instant ZIP download via Payhip" },
      { label: "Price", value: "₹30 (one-time)" },
    ],
  },
  {
    id: "festive-business-growth-kit-2026-27",
    name: "Festive Business Growth Kit 2026–27",
    nameEn: "55 editable Christmas & New Year designs, 40 bilingual captions and 10 reel scripts",
    badge: "New · Launch offer",
    category: "Digital templates",
    price: 299,
    compareAtPrice: 499,
    currency: "INR",
    checkoutUrl: "https://payhip.com/b/rZu1f",
    buyCta: "Buy now",
    cta: "Buy now",
    tagline:
      "55 editable festive designs, 40 bilingual captions and 10 reel scripts — one complete Christmas + New Year campaign.",
    description:
      "A complete festive campaign for small businesses — 30 posts, 15 stories, 10 reel covers, " +
      "40 bilingual captions and 10 reel scripts. Edit the PPTX files, post the PNGs, and launch " +
      "your Christmas + New Year offer without hiring a designer. Includes a 12-page guide and a " +
      "single-business commercial licence. The PPTX files are Canva-import ready; no Canva share " +
      "link is included.",
    image: "/store/festive/festive-hero.webp",
    alt: "HoshiyarTech Festive Business Growth Kit 2026–27 — 55 editable Christmas and New Year designs for small businesses",
    previewAspect: "square",
    previews: [
      {
        src: "/store/festive/festive-posts.webp",
        label: "30 posts",
        alt: "Festive social media post templates — 30 editable Christmas and New Year designs",
      },
      {
        src: "/store/festive/festive-stories.webp",
        label: "15 stories",
        alt: "Festive Instagram Story templates — 15 editable vertical designs",
      },
      {
        src: "/store/festive/festive-reels.webp",
        label: "10 reel covers",
        alt: "Festive Reel cover templates — 10 editable vertical designs",
      },
      {
        src: "/store/festive/festive-editable.webp",
        label: "Editable PPTX",
        alt: "Editable festive PowerPoint templates with real text boxes and separate product images",
      },
    ],
    includes: [
      "30 square social posts (1080 × 1080)",
      "15 Instagram Stories (1080 × 1920)",
      "10 Reel covers (1080 × 1920)",
      "40 English + Hindi captions",
      "10 short-form video scripts",
      "Editable PPTX + ready-to-post PNGs",
      "12-page PDF guide + commercial licence",
    ],
    specs: [
      { label: "Format", value: "PPTX + PNG + PDF + CSV/XLSX" },
      { label: "Designs", value: "55 designs · 30 posts, 15 stories, 10 reel covers" },
      { label: "Language", value: "English + Hindi captions" },
      { label: "Works with", value: "PowerPoint, Canva (PPTX import), Google Slides" },
      { label: "Delivery", value: "Instant ZIP download via Payhip" },
      { label: "Price", value: "₹299 launch (regular ₹499)" },
    ],
  },
  {
    id: "swasth-jeevan-ke-sutra",
    name: "स्वस्थ जीवन के सूत्र",
    nameEn: "58-Page Hindi Health & Family Wellness E-Book",
    badge: "New · Launch offer",
    category: "Digital ebook",
    price: 99,
    compareAtPrice: 199,
    currency: "INR",
    checkoutUrl: "https://payhip.com/b/gvQX6",
    landingUrl: "/store/swasth-jeevan-ke-sutra",
    buyCta: "Buy now",
    cta: "Buy now",
    tagline:
      "पूरे परिवार के लिए 58 पेज की सरल हिंदी हेल्थ ई-बुक — आहार, व्यायाम, नींद, बचाव और प्राथमिक उपचार।",
    description:
      "स्वस्थ जीवन के सूत्र एक व्यावहारिक हिंदी स्वास्थ्य मार्गदर्शिका है — 58 पेज, 8 भाग और " +
      "41 छोटे अध्याय। इसमें संतुलित थाली, प्रोटीन, आयरन, कैल्शियम, नमक-चीनी-तेल, घर पर " +
      "व्यायाम, योग, गहरी नींद, तनाव प्रबंधन, स्वच्छता, टीकाकरण, BP, मधुमेह, हृदय, वज़न, " +
      "पाचन, बच्चों/महिलाओं/बुज़ुर्गों की सेहत और प्राथमिक उपचार जैसे विषय सरल हिंदी में हैं। " +
      "साथ में 21 दिन की आदत तालिका और मेरा स्वास्थ्य रिकॉर्ड पेज भी शामिल है।",
    image: "/store/health/health-ebook-cover.webp",
    banner: "/store/health/health-ebook-banner.webp",
    alt: "स्वस्थ जीवन के सूत्र — 58 पेज की हिंदी हेल्थ और फैमिली वेलनेस ई-बुक",
    previews: [
      {
        src: "/store/health/health-whats-inside.webp",
        label: "What's inside",
        alt: "स्वस्थ जीवन के सूत्र — 8 भागों का overview page",
      },
      {
        src: "/store/health/health-look-inside.webp",
        label: "Sample pages",
        alt: "स्वस्थ जीवन के सूत्र — संतुलित थाली, ORS और 21 दिन की आदत तालिका sample pages",
      },
      {
        src: "/store/health/health-for-family.webp",
        label: "For the family",
        alt: "स्वस्थ जीवन के सूत्र — बच्चों, महिलाओं, पुरुषों और बुज़ुर्गों के लिए health sections",
      },
      {
        src: "/store/health/health-bonus-tools.webp",
        label: "Bonus tools",
        alt: "स्वस्थ जीवन के सूत्र — 21 दिन की आदत तालिका और मेरा स्वास्थ्य रिकॉर्ड page",
      },
    ],
    includes: [
      "58 पेज की PDF ई-बुक",
      "8 भाग, 41 छोटे अध्याय",
      "संतुलित थाली, पोषण और घर पर व्यायाम",
      "नींद, तनाव, मानसिक स्वास्थ्य और डिजिटल संतुलन",
      "स्वच्छता, टीकाकरण और प्राथमिक उपचार",
      "BP, मधुमेह, हृदय, वज़न और पाचन की सामान्य समझ",
      "बोनस: 21 दिन की आदत तालिका + मेरा स्वास्थ्य रिकॉर्ड",
    ],
    specs: [
      { label: "Format", value: "Digital ebook (PDF, 58 pages)" },
      { label: "Language", value: "Hindi" },
      { label: "Level", value: "Beginner / family-friendly" },
      { label: "Delivery", value: "Instant download via Payhip" },
      { label: "Price", value: "₹99 launch (regular ₹199)" },
    ],
  },
];

// Demo product jo abhi store page par dikh raha hai.
// Baaki products (PRODUCTS) baad me add honge — user ke bolne par.
export const PLANNER = {
  id: "mera-hindi-planner",
  name: "मेरा हिंदी प्लानर",
  nameEn: "Mera Hindi Planner",
  badge: "Launch offer",
  category: "Digital planner (PDF)",
  price: 99,
  compareAtPrice: 199,
  currency: "INR",
  orderUrl: "https://payhip.com/b/Tky4t",
  buyCta: "Buy for ₹99",
  tagline:
    "लक्ष्य, बजट और आदतें — सब एक जगह। 8 पेज, क्लिक करने योग्य टैब, प्रिंट या GoodNotes के लिए।",
  description:
    "मेरा हिंदी प्लानर आपके दिन, हफ्ते और महीने को एक जगह organise करता है — " +
    "बिना किसी app subscription के। इसमें goals, monthly calendar, weekly plan, " +
    "daily planner, budget tracker, habit tracker और notes के पेज हैं। PDF में " +
    "clickable tabs हैं, इसलिए आप सीधे किसी भी section पर जा सकते हैं।",
  image: "/planner/mera-hindi-planner-cover.webp",
  banner: "/planner/mera-hindi-planner-banner.webp",
  alt: "मेरा हिंदी प्लानर — 8 पेज का डिजिटल प्लानर PDF, क्लिक करने योग्य टैब के साथ",
  highlights: [
    "8 ready-to-use A4 pages",
    "7 sections with clickable tabs",
    "Print at home or write in GoodNotes",
    "Instant PDF download",
  ],
  previews: [
    {
      src: "/planner/planner-goals.webp",
      label: "Goals",
      alt: "मेरा हिंदी प्लानर — goals page with 3 goals and small steps",
    },
    {
      src: "/planner/planner-monthly.webp",
      label: "Monthly calendar",
      alt: "मेरा हिंदी प्लानर — monthly calendar page",
    },
    {
      src: "/planner/planner-daily.webp",
      label: "Daily planner",
      alt: "मेरा हिंदी प्लानर — daily planner with time slots and top 3 tasks",
    },
    {
      src: "/planner/planner-budget.webp",
      label: "Budget tracker",
      alt: "मेरा हिंदी प्लानर — budget and expense tracker page",
    },
  ],
  includes: [
    "Goals page — 3 goals, reasons, deadlines and small steps",
    "Monthly calendar + weekly plan",
    "Daily planner with time slots and top-3 tasks",
    "Budget & expense tracker with savings goal",
    "Habit tracker + notes & ideas page",
    "Clickable tabs for quick navigation",
  ],
  specs: [
    { label: "Format", value: "Digital planner (PDF)" },
    { label: "Pages", value: "8 pages · A4" },
    { label: "Language", value: "Hindi" },
    { label: "Works with", value: "Print, GoodNotes, Notability, any PDF app" },
    { label: "Delivery", value: "Instant download" },
    { label: "Price", value: "₹99 (one-time)" },
  ],
  faq: [
    {
      q: "Is this a printed planner?",
      a: "No. It is a digital PDF planner. You can print it at home or write on it in a PDF app like GoodNotes.",
    },
    {
      q: "Can I print it?",
      a: "Yes. Every page is A4 size, so it prints cleanly on a normal home printer. Print only the pages you need.",
    },
    {
      q: "Can I use it in GoodNotes?",
      a: "Yes. Import the PDF into GoodNotes, Notability, Xodo or Adobe Acrobat and write with your stylus or finger.",
    },
    {
      q: "Do the tabs work?",
      a: "Yes. The tabs on every page are internal PDF links. Tap a tab in any PDF app that supports links and you jump straight to that section.",
    },
    {
      q: "Is it in Hindi?",
      a: "Yes, all headings and prompts are in simple Hindi.",
    },
    {
      q: "How will I get the file?",
      a: "After payment on Payhip you get an instant download link, and Payhip also emails the PDF to the address you use at checkout. No waiting, no shipping.",
    },
    {
      q: "What is the refund policy?",
      a: "Digital products are delivered instantly, so refunds are limited to a duplicate charge or a broken file. Full details are on the Refund Policy page.",
    },
  ],
};

// English planner — separate product, separate Payhip checkout.
export const EN_PLANNER = {
  id: "my-planner-en",
  name: "My Planner",
  nameEn: "English Digital Planner",
  badge: "New · English edition",
  category: "Digital planner (PDF)",
  price: 99,
  compareAtPrice: 199,
  currency: "INR",
  orderUrl: "https://payhip.com/b/U7Hg2",
  buyCta: "Buy for ₹99",
  tagline:
    "Goals, budget and habits — all in one place. 8 pages, clickable tabs, print or GoodNotes.",
  description:
    "My Planner helps you organise your day, week and month in one place — without an app subscription. " +
    "It includes goals, monthly calendar, weekly plan, daily planner, budget tracker, habit tracker and notes pages. " +
    "The PDF has clickable tabs, so you can jump straight to any section.",
  image: "/planner/en/my-planner-cover.webp",
  banner: "/planner/en/my-planner-banner.webp",
  alt: "My Planner — 8-page English digital planner PDF with clickable tabs",
  highlights: [
    "8 ready-to-use A4 pages",
    "7 sections with clickable tabs",
    "Print at home or write in GoodNotes",
    "Instant PDF download",
  ],
  previews: [
    {
      src: "/planner/en/my-planner-goals.webp",
      label: "Goals",
      alt: "My Planner — goals page with 3 goals and small steps",
    },
    {
      src: "/planner/en/my-planner-monthly.webp",
      label: "Monthly calendar",
      alt: "My Planner — monthly calendar page",
    },
    {
      src: "/planner/en/my-planner-daily.webp",
      label: "Daily planner",
      alt: "My Planner — daily planner with time slots and top 3 priorities",
    },
    {
      src: "/planner/en/my-planner-budget.webp",
      label: "Budget tracker",
      alt: "My Planner — budget and expense tracker page",
    },
  ],
  includes: [
    "Goals page — 3 goals, reasons, deadlines and small steps",
    "Monthly calendar + weekly plan",
    "Daily planner with time slots and top-3 priorities",
    "Budget & expense tracker with savings goal",
    "Habit tracker + notes & ideas page",
    "Clickable tabs for quick navigation",
  ],
  specs: [
    { label: "Format", value: "Digital planner (PDF)" },
    { label: "Pages", value: "8 pages · A4" },
    { label: "Language", value: "English" },
    { label: "Works with", value: "Print, GoodNotes, Notability, any PDF app" },
    { label: "Delivery", value: "Instant download" },
    { label: "Price", value: "₹99 (one-time)" },
  ],
  faq: [
    {
      q: "Is this a printed planner?",
      a: "No. It is a digital PDF planner. You can print it at home or write on it in a PDF app like GoodNotes.",
    },
    {
      q: "Can I print it?",
      a: "Yes. Every page is A4 size, so it prints cleanly on a normal home printer. Print only the pages you need.",
    },
    {
      q: "Can I use it in GoodNotes?",
      a: "Yes. Import the PDF into GoodNotes, Notability, Xodo or Adobe Acrobat and write with your stylus or finger.",
    },
    {
      q: "Do the tabs work?",
      a: "Yes. The tabs on every page are internal PDF links. Tap a tab in any PDF app that supports links and you jump straight to that section.",
    },
    {
      q: "Is it in English?",
      a: "Yes, all headings and prompts are in English.",
    },
    {
      q: "How will I get the file?",
      a: "After payment on Payhip you get an instant download link, and Payhip also emails the PDF to the address you use at checkout.",
    },
    {
      q: "What is the refund policy?",
      a: "Digital products are delivered instantly, so refunds are limited to a duplicate charge or a broken file. Full details are on the Refund Policy page.",
    },
  ],
};

// Unified catalogue for the store page — planners + ebooks + templates.
// `checkoutUrl` normalises planners (orderUrl) with ebooks/templates (checkoutUrl).
export const ALL_PRODUCTS = [
  // Newest upload first — Damdar Fitness on top, then health ebook, then the festive kit.
  ...PRODUCTS.filter((p) => p.id === "damdar-fitness"),
  ...PRODUCTS.filter((p) => p.id === "swasth-jeevan-ke-sutra"),
  ...PRODUCTS.filter((p) => p.id === "festive-business-growth-kit-2026-27"),
  {
    ...PLANNER,
    id: "hindi",
    nameEn: "Mera Hindi Planner — Hindi edition",
    badge: "Hindi edition",
    buyCta: "Buy now",
    checkoutUrl: PLANNER.orderUrl,
  },
  {
    ...EN_PLANNER,
    id: "english",
    nameEn: "My Planner — English edition",
    badge: "English edition",
    buyCta: "Buy now",
    checkoutUrl: EN_PLANNER.orderUrl,
  },
  ...PRODUCTS.filter(
    (p) =>
      ![
        "damdar-fitness",
        "swasth-jeevan-ke-sutra",
        "festive-business-growth-kit-2026-27",
      ].includes(p.id)
  ),
];

// Purane pages (thank-you / download) ke liye pehla product default rehta hai.
export const PRODUCT = PRODUCTS[0];

export const STORE = {
  status: "live", // "coming-soon" | "live"
  eyebrow: "HoshiyarTech Store · Shop Now",
  title: "Practical digital products for creators, shops and social media.",
  subtitle:
    "Build strength with दमदार फिटनेस — a 47-page Hindi fitness, natural protein and home-workout " +
    "guide for ₹99. Learn how to earn with AI in our ₹99 Hindi ebook, build healthier family habits " +
    "with the 58-page Hindi health guide (₹99 launch), take control of your money with the Personal " +
    "Finance guide, design faster with 30 editable Canva templates for ₹30, launch your Christmas + " +
    "New Year campaign with the Festive Business Growth Kit (₹299 launch), or plan your month with " +
    "our Hindi and English digital planners — ₹99 each. All are instant downloads with secure " +
    "Payhip checkout.",
  primaryCta: "Get product updates",
  secondaryCta: "See what's inside",
  note: "No spam. Only new products and store updates.",
  stats: [
    { value: String(SEED_BLOGS.length), label: "Free articles published" },
    { value: String(ALL_PRODUCTS.length), label: "Products available" },
    { value: "50", label: "AI tools covered" },
    { value: "⚡", label: "Instant download" },
  ],
  benefits: [
    {
      icon: "✅",
      title: "Made for real use",
      desc: "Every product is built from real work — actual AI workflows and layouts used for real posts, not filler.",
    },
    {
      icon: "⚡",
      title: "Start in minutes",
      desc: "Download, open and use the same day. No subscriptions, no waiting for a course batch to start.",
    },
    {
      icon: "🔄",
      title: "Free updates",
      desc: "When a product is revised, existing buyers get the updated files at no extra cost.",
    },
  ],
  comingSoon: [
    {
      icon: "🤖",
      title: "Advanced AI playbooks",
      desc: "Next-level AI workflows for freelancers and small teams — deeper prompts, automation and client-ready systems.",
      image: "/store-practical-ebooks.webp",
      alt: "Person reading an advanced AI playbook on a tablet",
    },
    {
      icon: "🎥",
      title: "Creator courses",
      desc: "Short, focused lessons on YouTube growth, video processing, thumbnails and analytics — no fluff, no filler.",
      image: "/store-creator-courses.webp",
      alt: "Professional video camera and microphone for creator courses",
    },
  ],
  faq: [
    {
      q: "What can I buy right now?",
      a: "Eight digital products: दमदार फिटनेस (₹99) — a 47-page Hindi fitness, natural protein, diet-plan and home-workout ebook with a protein chart, 7-day meal plans, 4-week workout plan and 30-day tracker; स्वस्थ जीवन के सूत्र (₹99 launch, regular ₹199) — a 58-page Hindi health and family wellness ebook covering food, exercise, sleep, hygiene, prevention and first aid; मेरा हिंदी प्लानर (₹99) and My Planner (English, ₹99) — 8-page PDF planners with clickable tabs; AI से कमाई के 50 व्यावहारिक तरीके (₹99) — a Hindi ebook with 50 AI tools, 50 ready prompts, 3 case studies and a 30-day action plan; Personal Finance, Made Simple (₹99) — a beginner-friendly English guide to budgeting, saving, debt, credit and investing; the Social Media Canva Template Bundle (₹30) with 30 editable PPTX templates for Instagram, stories and YouTube thumbnails; and the Festive Business Growth Kit 2026–27 (₹299 launch, regular ₹499) with 55 editable Christmas and New Year designs, 40 bilingual captions and 10 reel scripts.",
    },
    {
      q: "What is included in Damdar Fitness?",
      a: "47 pages in Hindi: natural protein sources for vegetarians and non-vegetarians, a protein chart with smart food pairings, six desi protein shakes and quick high-protein recipes, 7-day vegetarian and high-protein muscle diet plans, a 4-week home workout plan with 12 main exercises, cardio and yoga basics, sleep, water, supplements and myth-busting, special situations, and a 30-day tracker with notes pages.",
    },
    {
      q: "What is included in the health ebook?",
      a: "58 pages across 8 parts and 41 short chapters: balanced plate and nutrition, walking and home strength exercises, yoga and breathing, deep sleep, stress and mental health, digital balance, hygiene and vaccination, common conditions such as BP, diabetes, heart, weight and digestion, health for children, women, men and seniors, plus first aid for wounds, burns, dehydration/ORS and CPR. Bonus pages include a 21-day habit tracker and a personal health record.",
    },
    {
      q: "What is included in the AI ebook?",
      a: "50 AI tools with practical use cases, 50 ready-to-use prompts, 3 illustrative case studies, a 30-day action plan and a one-page action checklist. It is written in Hindi for beginners as well as working professionals.",
    },
    {
      q: "What is included in the Canva bundle?",
      a: "30 editable PPTX templates: 12 social media feed posts, 10 Instagram story layouts and 8 YouTube thumbnails — plus a quick-start PDF guide with import and editing steps.",
    },
    {
      q: "What is included in the Festive Business Growth Kit?",
      a: "30 square social posts, 15 Instagram Stories, 10 Reel covers, 40 English + Hindi captions, 10 short-form video scripts, editable PPTX source files, ready-to-post PNGs, a 12-page PDF guide and a single-business commercial licence. The PPTX files are Canva-import ready; no Canva share link is included.",
    },
    {
      q: "Do I need Canva Pro?",
      a: "You can open and edit the templates with a free Canva account. Some premium elements, fonts or photos inside Canva may require Canva Pro — you can always replace them with free alternatives.",
    },
    {
      q: "How will I receive my purchase?",
      a: "All products are delivered instantly by Payhip. दमदार फिटनेस, स्वस्थ जीवन के सूत्र, Personal Finance Made Simple and both planners download as PDFs; the AI ebook, Canva bundle and Festive Business Growth Kit arrive as ZIP downloads. Nothing is shipped and there is nothing to wait for.",
    },
    {
      q: "Which payment methods are supported?",
      a: "The payment methods available for your country are shown at Payhip checkout before you pay. We do not store card or UPI details on this website.",
    },
    {
      q: "Can I use these products for client work?",
      a: "The Canva templates licence covers personal and commercial use, including client projects. The ebook is for personal learning — you may apply the ideas in client work, but you cannot resell or redistribute the files. See the License Policy for full details.",
    },
    {
      q: "What is the refund policy?",
      a: "Because these are digital products delivered instantly, refunds are limited to cases such as a duplicate charge, a broken file or a product that does not match its description. Full details are on the Refund Policy page.",
    },
    {
      q: "Are the products in English or Hindi?",
      a: "दमदार फिटनेस, स्वस्थ जीवन के सूत्र, both planners and the AI ebook are in Hindi. Personal Finance, Made Simple is in English. The Canva template and Festive Kit design text is in English and fully editable; the Festive Kit also includes 40 ready-to-use English and Hindi captions. Replace any sample copy with Hindi or another language in PowerPoint or Canva.",
    },
    {
      q: "Do I get free updates?",
      a: "Yes. When a product is revised, existing buyers get the updated files at no extra cost. Payhip sends the update to the email used at checkout.",
    },
  ],
};
