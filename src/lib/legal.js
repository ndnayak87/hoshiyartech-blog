// Legal / policy pages ka content — React page aur prerender dono isi se padhte hain.
// Ye general information hai, legal advice nahi. Zaroorat par advocate se check karwayein.

import { CONTACT } from "./company.js";

export const UPDATED = "7 November 2026";

export const LEGAL = {
  privacy: {
    title: "Privacy Policy",
    desc: "How HoshiyarTech collects, uses and protects your personal data — email addresses for product updates, analytics, and your rights.",
    intro:
      "This Privacy Policy explains what information HoshiyarTech collects when you visit hoshiyartech.in, why we collect it, and how you can control it.",
    sections: [
      {
        h: "1. Information we collect",
        p: [
          "Email address — only when you choose to join the product updates newsletter or contact us. We do not collect names, phone numbers or addresses unless you send them to us yourself.",
          "Usage data — anonymous, aggregated information such as pages visited, device type, browser and approximate location, collected through analytics.",
          "We do not collect or store card, UPI or bank details on this website. When a checkout is live, payment is processed by a third-party payment provider on their own secure page.",
        ],
      },
      {
        h: "2. How we use your information",
        p: [
          "To send the product updates you asked for — purchase links, launch information and occasional product news.",
          "To answer your questions and support requests.",
          "To understand which articles and pages are useful, so we can improve the site.",
          "We do not sell, rent or trade your personal information to anyone.",
        ],
      },
      {
        h: "3. Cookies and analytics",
        p: [
          "This site uses Google Analytics and Firebase (Google) to measure traffic and site performance. These services may set cookies or similar identifiers.",
          "You can block or delete cookies in your browser settings. Blocking analytics cookies does not stop you from reading articles or using the store page.",
        ],
      },
      {
        h: "4. Service providers",
        p: [
          "We use Google Firebase for hosting, analytics and storing newsletter sign-ups. Their handling of data is governed by Google's privacy terms.",
          "If you buy a product, the payment provider and the platform that delivers the files will process the data needed to complete your order.",
        ],
      },
      {
        h: "5. Retention and security",
        p: [
          "Newsletter emails are kept until you unsubscribe or ask us to delete them. Support emails are kept only as long as needed to resolve the issue.",
          "We use reasonable technical measures to protect data, but no website or email system can be guaranteed 100% secure.",
        ],
      },
      {
        h: "6. Your rights",
        p: [
          "You can ask us to access, correct or delete the personal data we hold about you, and you can unsubscribe from product updates at any time using the link in the email.",
          "To make a request, email " + CONTACT.email + " and we will respond within a reasonable time.",
        ],
      },
      {
        h: "7. Children",
        p: [
          "This website is not directed at children under 13, and we do not knowingly collect personal information from them.",
        ],
      },
      {
        h: "8. Changes to this policy",
        p: [
          "We may update this policy when our services or the law change. The latest version will always be published on this page with a new update date.",
        ],
      },
      {
        h: "9. Contact",
        p: [
          "Questions about privacy? Email " +
            CONTACT.email +
            " or write to us at " +
            CONTACT.address +
            ", India.",
        ],
      },
    ],
  },

  terms: {
    title: "Terms of Service",
    desc: "The terms that apply when you use hoshiyartech.in or buy a HoshiyarTech digital product.",
    intro:
      "By using hoshiyartech.in you agree to these terms. Please read them before buying a product or subscribing to updates.",
    sections: [
      {
        h: "1. Who we are",
        p: [
          "HoshiyarTech is a technology blog and digital studio based in " +
            CONTACT.address +
            ", India. " +
            CONTACT.registration +
            ".",
        ],
      },
      {
        h: "2. Use of this website",
        p: [
          "You may read, share links to, and print articles for personal use. You may not copy large parts of our content, republish it as your own, or use automated tools to scrape the site.",
          "You agree not to misuse the site, attempt to break its security, or interfere with other visitors.",
        ],
      },
      {
        h: "3. Digital products",
        p: [
          "Our products are digital downloads or template links delivered by email or a download page. There is no physical shipment.",
          "Product descriptions, contents and requirements are listed on the store page. Please read them before purchasing.",
        ],
      },
      {
        h: "4. Pricing and payment",
        p: [
          "Prices, currency and accepted payment methods are shown at checkout before you pay. We may change prices or run offers at any time, but the price shown at the moment of purchase applies to that order.",
          "Applicable taxes, if any, are shown at checkout. Payment is handled by a third-party provider; we do not store your card or UPI details.",
        ],
      },
      {
        h: "5. Intellectual property",
        p: [
          "All articles, branding, page designs and product files on this site belong to HoshiyarTech unless stated otherwise. Your rights to use purchased templates are described in the License Policy.",
          "Canva is a trademark of Canva Pty Ltd. HoshiyarTech is not affiliated with, endorsed by or sponsored by Canva.",
        ],
      },
      {
        h: "6. Third-party links",
        p: [
          "Some pages link to external websites or tools. We are not responsible for their content, availability or privacy practices.",
        ],
      },
      {
        h: "7. Disclaimer",
        p: [
          "Content is provided for general information and education. Technology changes quickly, so always verify important details with official documentation before acting.",
          "We do not guarantee that the site will be uninterrupted or error-free.",
        ],
      },
      {
        h: "8. Limitation of liability",
        p: [
          "To the maximum extent permitted by law, HoshiyarTech is not liable for indirect or consequential losses arising from the use of this website or our products. Our total liability for any order is limited to the amount you paid for that order.",
        ],
      },
      {
        h: "9. Governing law",
        p: [
          "These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the courts of Chhattisgarh, India.",
        ],
      },
      {
        h: "10. Contact",
        p: [
          "For any question about these terms, email " + CONTACT.email + ".",
        ],
      },
    ],
  },

  refund: {
    title: "Refund Policy",
    desc: "Refund and cancellation rules for HoshiyarTech digital products, including Canva templates — what qualifies, what does not, and how to request a refund.",
    intro:
      "Digital products are delivered instantly, so refunds are limited. We still want every buyer to be treated fairly — if something is broken or you were charged twice, we will fix it.",
    sections: [
      {
        h: "1. Nature of digital products",
        p: [
          "Because template links and download files are delivered immediately and cannot be returned, all sales are generally final once the product has been accessed or downloaded.",
        ],
      },
      {
        h: "2. When we will refund",
        p: [
          "You were charged twice for the same order.",
          "The download link or template link does not work and we cannot fix it within 3 business days.",
          "The files are corrupted, unreadable or materially different from what the product page describes.",
          "You paid but never received the product, and we cannot deliver it.",
        ],
      },
      {
        h: "3. When we will not refund",
        p: [
          "You changed your mind after accessing the files.",
          "You do not have a Canva account, or your Canva plan does not include a feature you assumed was included.",
          "You expected different designs, colours or content that were not promised on the product page.",
          "You shared, resold or redistributed the files, which breaches the License Policy.",
        ],
      },
      {
        h: "4. How to request a refund",
        p: [
          "Email " +
            CONTACT.email +
            " within 7 days of purchase with the subject line \"Refund request\", your order or payment ID, the email used at checkout, and a short description of the problem. Screenshots help.",
        ],
      },
      {
        h: "5. Processing time",
        p: [
          "Approved refunds are processed within 5–7 business days to the original payment method. Your bank or payment provider may take additional time to show the credit.",
        ],
      },
      {
        h: "6. Chargebacks",
        p: [
          "Please contact us before opening a chargeback. Most issues can be resolved faster by email. Fraudulent chargebacks may lead to the licence being cancelled.",
        ],
      },
      {
        h: "7. Contact",
        p: [
          "Refund questions: " + CONTACT.email + " · " + CONTACT.phone + ".",
        ],
      },
    ],
  },

  license: {
    title: "License Policy",
    desc: "How you may use HoshiyarTech Canva templates and digital products — personal and commercial use, restrictions, and third-party assets.",
    intro:
      "When you buy a HoshiyarTech digital product, you receive a licence to use it — not ownership of the files or the copyright. This page explains exactly what is allowed.",
    sections: [
      {
        h: "1. What you can do",
        p: [
          "Use the templates for your own personal projects.",
          "Use the templates in commercial work — for your business, your clients, or social media pages you manage.",
          "Edit colours, text, images and layout inside Canva to fit your brand.",
          "Publish the finished designs on social media, websites, print material and presentations.",
        ],
      },
      {
        h: "2. What you cannot do",
        p: [
          "Resell, sublicense or give away the template files or Canva template links.",
          "Share the edit link publicly or with people who did not buy the product.",
          "Upload the templates to marketplaces, template libraries or freebie sites.",
          "Claim the original template design as your own work or register it as a trademark.",
          "Use the templates in a way that is illegal, hateful, misleading or infringes someone else's rights.",
        ],
      },
      {
        h: "3. Canva account and features",
        p: [
          "You need a Canva account to open and edit the templates. Some elements, fonts or photos may require Canva Pro; this is clearly noted where possible.",
          "HoshiyarTech is not affiliated with Canva. Canva's own terms apply to your Canva account.",
        ],
      },
      {
        h: "4. Third-party assets",
        p: [
          "Templates may contain fonts, photos or graphics from Canva's library or other providers. Those assets remain subject to their own licences and may have separate restrictions.",
        ],
      },
      {
        h: "5. Attribution",
        p: [
          "You do not need to credit HoshiyarTech on your finished designs. A mention is appreciated but never required.",
        ],
      },
      {
        h: "6. Updates",
        p: [
          "If a product is revised, existing buyers may receive the updated version at no extra cost. Updates do not create a new licence or extend the terms.",
        ],
      },
      {
        h: "7. Termination",
        p: [
          "If these terms are breached, the licence ends immediately and you must stop using and delete the files. Refunds are not available for licence breaches.",
        ],
      },
      {
        h: "8. Contact",
        p: [
          "Not sure whether your planned use is allowed? Email " + CONTACT.email + " before you publish.",
        ],
      },
    ],
  },
};
