import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import type { ContactRow } from "@/constants/contact";
import { CONTACT } from "@/constants/contact";

export type PolicyLink = {
  label: string;
  href: string;
};

export const policies: PolicyLink[] = [
  {
    label: "Returns, Refunds & Cancellation Policy",
    href: "/returns-refunds-cancellation",
  },
  {
    label: "Shipping & Delivery Policy",
    href: "/shipping-and-delivery-policy",
  },
  {
    label: "Product Condition Guide",
    href: "/product-condition-guide",
  },
  { label: "Warranty Policy", href: "/warranty" },
  { label: "Payment Terms", href: "/payment-terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-condition" },
];

export const includeItems = [
  "Your full name",
  "Your order number",
  "Your contact details: phone number and email address",
  "The name and model of the product your complaint relates to",
  "A clear description of your complaint and what happened",
  "What outcome you are looking for",
  "Any supporting evidence: photographs, videos, or screenshots where relevant",
];

export const timeframes = [
  {
    stage: "Acknowledgement of complaint",
    target: "Same day or within 1 working day",
  },
  {
    stage: "Standard complaint response",
    target: "Within 5 working days of receipt",
  },
  {
    stage: "Complex complaints requiring inspection",
    target: "Progress update within 5 working days with estimated timeframe",
  },
  {
    stage: "Formal complaint acknowledgement",
    target: "Within 2 working days",
  },
  {
    stage: "Formal complaint full response",
    target: "Within 14 calendar days of receipt",
  },
];

export const complaintsContactRows: ContactRow[] = [
  {
    icon: Mail,
    label: "Email (Primary)",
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
  {
    icon: Clock,
    label: "Business Hours",
    value:
      "Monday – Friday: 10:00am – 5:00pm  |  Saturday: 10:00am – 2:00pm  |  Closed Bank Holidays",
  },
  {
    icon: MapPin,
    label: "Postal Address",
    value: CONTACT.address.inline,
  },
];

// Prose blocks, in page order.
export const commitment = [
  "At Techno Vision, we take every complaint seriously. We understand that things do not always go as planned, and when they do not, we want to make it right as quickly and fairly as possible.",
  "Our goal is to resolve every complaint at the first point of contact. If we cannot do that immediately, we will keep you informed throughout the process and ensure you receive a clear, honest response.",
  "All complaints are assessed against our published policies and applicable UK consumer law. We encourage all customers to read our relevant policies before raising a complaint, as this helps ensure the best possible outcome and avoids unnecessary delays.",
];

export const policiesIntro =
  "Before raising a complaint, we strongly encourage you to read our relevant policies, which are available on our website at localhost:3000. Many concerns can be resolved quickly by referring to the applicable policy, and understanding our terms will help ensure your complaint is assessed as efficiently as possible.";

export const policiesNote =
  "Complaints that are investigated and found to fall outside the scope of our policies and your statutory rights under UK consumer law will not be upheld. In all such cases, we will inform you clearly in writing and explain the reasons for our decision. This does not affect any statutory rights you may have under applicable UK law.";

export const howToRaise = [
  "If you are not satisfied with any aspect of your experience with Techno Vision (whether relating to a product, an order, a return, a refund, a warranty claim, or our customer service), please contact us directly. This is always the fastest and most effective way to resolve any issue.",
  "Email is our primary and fastest response channel. We aim to respond to all complaints as promptly as possible during business hours.",
];

export const whatToIncludeIntro =
  "To help us resolve your complaint as quickly as possible, please include the following information when you contact us:";

export const whatToIncludeOutro =
  "The more detail you provide, the faster we can investigate and respond. Incomplete information may result in delays while we gather the facts.";

export const acknowledgement =
  "We will acknowledge receipt of your complaint promptly via WhatsApp, SMS, or email, whichever method you used to contact us. Our aim is to acknowledge all complaints on the same day or within one working day of receipt.";

export const investigation = [
  "Once we have acknowledged your complaint, our team will investigate the matter fully. This may involve reviewing your order details, inspecting photographs or evidence you have provided, consulting with our technical team, or liaising with our courier partners where relevant.",
  "We aim to provide a full response to all complaints within 5 working days of receipt. Where a complaint requires more time to investigate (for example, if a device needs to be returned and inspected), we will keep you informed of progress and provide an estimated timeframe.",
  "All complaints are assessed against our published policies and applicable UK consumer law. We assess each complaint fairly and on its individual merits.",
];

export const resolution = [
  "We will communicate our findings and proposed resolution to you via WhatsApp, SMS, or email.",
  "Where our investigation finds that your complaint is upheld (for example, where we have made an error or where the issue falls within the scope of our policies or your statutory rights), we will take appropriate action promptly. This may include a refund, replacement, repair, or another suitable remedy in accordance with our Returns, Refunds & Cancellation Policy.",
  "Where our investigation finds that the reported issue does not fall within the scope of our policies or your statutory rights under UK consumer law, we will inform you clearly in writing and explain our reasons. We will always be transparent about the basis for our decision. This does not affect any statutory rights you may have under applicable UK law.",
];

export const formalIntro =
  "If your complaint is not resolved to your satisfaction through our standard customer service process, you may escalate it as a formal complaint by contacting us in writing and marking your message clearly as 'Formal Complaint':";

export const formalChannels = [
  {
    label: "Email:",
    text: "support@technovision.example (subject line: Formal Complaint)",
  },
  {
    label: "Post:",
    text: "Techno Vision, 123 Example Street, London, England, EC1A 1AA (marked: Formal Complaint)",
  },
];

export const formalOutro =
  "We will acknowledge your formal complaint within 2 working days and aim to provide a full written response within 14 calendar days of receipt.";

export const unresolved =
  "We are committed to resolving every complaint fairly and to your satisfaction. If you feel your complaint has not been adequately resolved after following our complaints process, you may seek independent guidance from relevant consumer advisory services available in the United Kingdom.";

export const contactIntro =
  "For all complaints and queries, please contact us using the details below. We are here to help and always aim to resolve issues fairly and promptly.";

export const faqIntro =
  "The questions below cover the most common queries about our complaints process. Refer to the relevant section above for full details.";