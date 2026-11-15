import type { LucideIcon } from "lucide-react";

// Single source of truth for Techno Vision contact + company details.
// Page-specific contact rows are assembled in the per-page content files
// (see src/constants/content/*) so wording stays exact while the underlying
// values live in one place.
export const CONTACT = {
  whatsapp: {
    value: "+44 20 0000 0000",
    href: "https://wa.me/442000000000",
  },
  phone: {
    value: "+44 20 0000 0000",
    href: "tel:+442000000000",
  },
  email: {
    value: "rahathssn@gmail.com",
    href: "mailto:rahathssn@gmail.com",
  },
  website: {
    value: "localhost:3000",
    href: "http://localhost:3000",
  },
  socials: {
    instagram: {
      label: "Instagram",
      href: "https://www.instagram.com/expressgadgetsltd",
    },
    facebook: {
      label: "Facebook",
      href: "https://www.facebook.com/people/Express-Gadgets-Limited/61592828986785/",
    },
  },
  address: {
    lines: ["Techno Vision", "123 Example Street, London", "England, EC1A 1AA"],
    inline: "Techno Vision, 123 Example Street, London, England, EC1A 1AA",
  },
  company: {
    name: "Techno Vision",
    registration: "Registered in England and Wales No. 00000000",
    vat: "VAT No. 000000000",
  },
} as const;

// Shown above every contact block (except the site footer) so customers know
// these channels only cover enquiries and orders placed through this website.
export const CONTACT_NOTICE =
  "Please note that this email and contact channel are exclusively for this website-related enquiries and orders. Enquiries or orders from other channels will not be eligible for a response.";

// Shared shape for a contact line rendered by <ContactList />.
export type ContactRow = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  // Muted parenthetical shown after the value (e.g. "fastest response").
  note?: string;
};