import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { CONTACT } from "@/constants/contact";

export const contactHero = {
  eyebrow: "We're here to help",
  title: "Contact Us",
} as const;

// Soft, dark-mode-safe accent tones for the contact-channel icon chips.
export type ChannelTone = "blue" | "green" | "indigo" | "amber" | "violet";

export type ContactChannel = {
  icon: LucideIcon;
  tone: ChannelTone;
  label: string;
  // Primary value shown in bold (linked when `href` is set).
  value: string;
  // Optional muted line beneath the value.
  sub?: string;
  href?: string;
  external?: boolean;
  note?: string;
};

export const contactChannels: ContactChannel[] = [
  {
    icon: Mail,
    tone: "blue",
    label: "Email us",
    value: CONTACT.email.value,
    sub: "Send us an email anytime.",
    href: CONTACT.email.href,
    note: "Fastest response",
  },
  {
    icon: MessageCircle,
    tone: "green",
    label: "WhatsApp",
    value: CONTACT.whatsapp.value,
    sub: "Chat with us directly.",
    href: CONTACT.whatsapp.href,
    external: true,
  },
  {
    icon: Phone,
    tone: "indigo",
    label: "Call us",
    value: CONTACT.phone.value,
    sub: "Mon – Fri, 10:00am – 5:00pm",
    href: CONTACT.phone.href,
  },
  {
    icon: MapPin,
    tone: "amber",
    label: "Office address",
    value: "123 Example Street",
    sub: "London, England, EC1A 1AA",
  },
  {
    icon: Clock,
    tone: "violet",
    label: "Working hours",
    value: "Monday – Saturday",
    sub: "Mon–Fri 10am–5pm · Sat 10am–2pm",
  },
];

// Guidance shown beneath the contact form on how to raise a query.
export const contactGuidance = {
  intro: "For any queries, please contact us by email.",
  policyNote: {
    before: "If your query is regarding a return, refund, or cancellation, please read our ",
    linkLabel: "Return, Refund & Cancellation Policy",
    href: "/returns-refunds-cancellation",
    after:
      " first. Once you have reviewed the policy, please complete the contact form with the required information.",
  },
  checklistIntro: "To help us deal with your query quickly, please include:",
  checklist: [
    "Order number",
    "Your name",
    "Your email address",
    "Your full address",
    "A clear description of your query or issue",
  ],
  outro:
    "Providing all the relevant information will help us respond to your request as quickly as possible.",
} as const;

// Topics offered in the contact form's subject dropdown.
export const contactTopics = [
  "General enquiry",
  "Question about a product",
  "Help with my order",
  "Returns or refund",
  "Warranty claim",
  "Something else",
] as const;
