import {
  BadgeCheck,
  Camera,
  Gamepad2,
  Joystick,
  Laptop,
  Leaf,
  Mail,
  MessageCircle,
  PiggyBank,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
  Watch,
} from "lucide-react";

import type { ContactRow } from "@/constants/contact";
import { CONTACT } from "@/constants/contact";

export const aboutHeroParagraphs = [
  "Techno Vision is a UK-registered refurbished electronics retailer specialising in Apple products and a wide range of other refurbished technology, including Windows laptops, gaming laptops, gaming consoles, cameras and smartwatches.",
  "Every device we sell is professionally tested, thoroughly inspected and verified to be in full working order before it reaches you. We stand behind every product with our own quality assurance process, our own warranty and our own UK-based customer service team.",
];

export const whoWeAre =
  "Techno Vision is a UK-registered refurbished electronics retailer, trading since 2019. We are a dedicated team of people who are passionate about technology and committed to selling refurbished devices that genuinely deliver. Every device we list has been tested and inspected before it goes anywhere near a customer. If it does not pass, it does not get sold. That is not a policy statement; it is just how we work.";

export const ourStory = [
  "We started Techno Vision in 2019 with a simple idea: premium refurbished technology should not be out of reach for most people. The only reason a refurbished MacBook, gaming laptop or quality camera costs less than new is because someone else owned it first. Take away the new packaging and the new price tag, test it properly, describe it honestly, and you have a product that performs every bit as well at a fraction of the cost.",
  "That idea has not changed since we started. What has changed is the range we carry, the size of our team, and the number of customers across the UK who trust us to get it right. We are proud of that and we do not take it lightly.",
];

export const whatWeSellIntro =
  "Refurbished Apple products are at the heart of what we do. Refurbished MacBooks, iPads, iMacs and other Apple devices make up a significant part of our range and the area where our technical expertise runs deepest. Alongside our Apple range we carry a wide selection of other refurbished technology.";

export const whyRefurbished = [
  {
    icon: PiggyBank,
    title: "Save Significantly Compared to Buying New",
    body: "Whether it is a refurbished MacBook, a refurbished Windows laptop or a refurbished gaming console, the savings compared to buying new can be substantial. Technology holds its performance far longer than it holds its new price; you get the same capability for a fraction of the cost.",
  },
  {
    icon: Leaf,
    title: "Better for the Planet",
    body: "Every refurbished device sold is one less device heading to landfill. Electronic waste is a serious and growing global problem, and choosing refurbished is one of the most straightforward things a consumer can do to reduce their contribution to it.",
  },
  {
    icon: BadgeCheck,
    title: "Fully Tested. Honestly Described.",
    body: "A device from Techno Vision is not simply a used device that has been wiped and relisted. It is inspected, tested, graded and described accurately. Our six-tier grading system tells you exactly what cosmetic condition to expect, with no surprises when your order arrives.",
  },
];

export const whatWeSell = [
  { icon: Laptop, label: "Refurbished Windows laptops from well-known brands" },
  {
    icon: Gamepad2,
    label: "Refurbished gaming laptops for performance-focused buyers",
  },
  { icon: Joystick, label: "Refurbished gaming consoles including PlayStation" },
  {
    icon: Camera,
    label: "Refurbished cameras including compact, mirrorless and DSLR",
  },
  { icon: Watch, label: "Refurbished smartwatches" },
];

export const expectations = [
  "Every refurbished device tested and verified before dispatch",
  "Free delivery on every order across the UK",
  "30 day returns with no awkward questions",
  "6 month warranty on all refurbished devices",
  "Real customer support via WhatsApp, phone or email",
  "Honest grading with no surprises when your order arrives",
  "Secure payment processing on every order",
];

// Brand promises surfaced in the hero band. Mirrors the trust badges used in the footer.
export const heroBadges = [
  { icon: Truck, label: "Free UK Delivery" },
  { icon: RotateCcw, label: "30 Day Returns" },
  { icon: ShieldCheck, label: "6 Month Warranty" },
];

// Accent dot per grade, best -> most worn. Mirrors the Product Condition Guide page.
export const GRADE_TONES = [
  "bg-success",
  "bg-success/60",
  "bg-primary",
  "bg-primary/60",
  "bg-warning",
  "bg-warning/60",
];

export const aboutContactRows: ContactRow[] = [
  {
    icon: Mail,
    label: "Email (preferred)",
    value: CONTACT.email.value,
    href: CONTACT.email.href,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsapp.value,
    href: CONTACT.whatsapp.href,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT.phone.value,
    href: CONTACT.phone.href,
  },
];

export const aboutHours = ["Monday to Friday, 10am to 5pm", "Saturday, 10am to 2pm"];