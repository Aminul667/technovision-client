import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import type { ContactRow } from "@/constants/contact";
import { CONTACT } from "@/constants/contact";

export type PolicyTableData = { headers: string[]; rows: string[][] };
export type RelatedPolicy = { label: string; href?: string };

// Intro
export const introTitle = "Please Read Before You Order";

export const intro = [
  "These Terms and Conditions apply to your use of our website, localhost:3000, and to every order you place with Techno Vision. By placing an order or using our website, you agree to be bound by these terms.",
  "These terms work alongside our other policies, including our Returns, Refunds and Cancellation Policy, our Shipping and Delivery Policy, our Privacy and Cookie Policy, our Complaints Policy, and our Payment Terms. Where relevant, this document refers to those policies rather than repeating them in full.",
  "Nothing in these terms affects your statutory rights as a consumer under UK law.",
];

// 1. Who We Are
export const whoWeAreIntro =
  "Techno Vision is a company registered in England and Wales, specialising in the sale of refurbished electronics including Apple products, Windows laptops, gaming laptops, gaming consoles, cameras and smartwatches.";

export const whoWeAreTable: PolicyTableData = {
  headers: ["Detail", "Information"],
  rows: [
    ["Company Name", CONTACT.company.name],
    ["Registered Address", "123 Example Street, London, England, EC1A 1AA"],
    ["Company Registration", CONTACT.company.registration],
    ["VAT Number", "000000000"],
    ["Email", CONTACT.email.value],
    ["Phone", CONTACT.phone.value],
    ["Website", CONTACT.website.value],
  ],
};

// 2. Use of Our Website
export const websiteIntro =
  "By accessing or using our website, you agree to use it only for lawful purposes and in a way that does not infringe the rights of, or restrict or inhibit the use and enjoyment of, the website by any other party.";

export const websiteProhibitedIntro =
  "You must not use our website in any of the following ways:";

export const websiteProhibited = [
  "To engage in any activity that is unlawful or fraudulent.",
  "To attempt to gain unauthorised access to our website, servers, or any systems connected to our website.",
  "To transmit or upload any material that contains viruses, malicious code, or anything designed to interfere with the operation of our website.",
  "To copy, reproduce, or republish any content from our website without our prior written consent.",
  "To use automated systems, bots, or scrapers to extract data or content from our website.",
];

export const websiteOutro =
  "We reserve the right to restrict or terminate your access to our website at our discretion if we reasonably believe you have breached these terms.";

// 3. Products and Product Descriptions
export const products = [
  "All products sold by Techno Vision are refurbished items. We make every effort to ensure that product descriptions, images, specifications and condition grading shown on our website are accurate.",
  "Cosmetic condition is described in accordance with our Product Condition Guide, which sets out our six tier grading system from New through to our Stallone grade. Please refer to this guide for a full explanation of what each condition grade means before placing your order.",
  "All products are professionally tested and verified to be in full working order before dispatch, unless a specific fault or limitation is disclosed on the individual product listing.",
  "Images shown on our website are for illustrative purposes. As our products are refurbished and individually graded, the exact item you receive may show variations in cosmetic condition consistent with the grade selected, even where it differs slightly in appearance from the image shown.",
];

// 4. Pricing and Availability
export const pricing = [
  "All prices displayed on our website are in British Pounds Sterling and are inclusive of VAT where applicable, unless otherwise stated on the product listing.",
  "We make every reasonable effort to ensure prices and product availability shown on our website are accurate and up to date. However, errors may occasionally occur. If we discover a pricing or availability error after you have placed an order, we will contact you as soon as possible. You will be given the choice to proceed with the order at the correct price, or to cancel your order for a full refund.",
  "We reserve the right to change prices on our website at any time. Changes will not affect orders that have already been confirmed.",
];

// 5. Placing an Order
export const placingOrder = [
  "When you place an order through our website, you are making an offer to purchase the item or items in your basket. A contract between you and Techno Vision is formed once we send you an order confirmation via email, WhatsApp, or both.",
  "We reserve the right to decline or cancel any order at our discretion, for example where an item is no longer available, where a pricing error has occurred, or where we suspect fraudulent activity. If we cancel an order after payment has been taken, we will issue a full refund.",
  "You are responsible for ensuring that all information provided at checkout, including your name, delivery address, and contact details, is accurate and complete. Techno Vision is not responsible for delays or delivery issues arising from incorrect information provided by the customer.",
];

// 6. Payment
export const payment = [
  "Payment is taken in full at the point of order through our secure payment processor, Stripe. We accept Visa, Mastercard, Apple Pay, Google Pay and PayPal. Full details of accepted payment methods, payment security, and refund timeframes are set out in our Payment Terms.",
  "We do not store your full card details. All payment information is processed securely by Stripe in accordance with PCI DSS standards.",
];

// 7. Delivery
export const delivery = [
  "We deliver to addresses within the United Kingdom. Delivery is free on all orders. Delivery timeframes vary depending on the product purchased and are displayed on each individual product listing.",
  "Our standard order cut off time is 2:00 PM. Orders placed before this time are dispatched the same working day, and orders placed after this time are dispatched the next working day.",
  "Full details of our delivery process, including courier information, failed delivery procedures, and delivery to remote areas, are set out in our Shipping and Delivery Policy, which forms part of these terms.",
];

// 8. Cancellation, Returns and Refunds
export const cancellation = [
  "You have the right to cancel your order before it has been dispatched, and a statutory right to cancel your order within 14 days of delivery under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013. In addition to this statutory right, we voluntarily extend our return window to 30 days from the date of delivery.",
  "Full details of how to cancel an order, how to return an item, return postage responsibilities, and how refunds are calculated and processed, including any applicable deductions for customer caused damage, are set out in full in our Returns, Refunds and Cancellation Policy, which forms part of these terms.",
];

// 9. Warranty
export const warranty = [
  "All refurbished devices sold by Techno Vision are covered by our 6 month Seller Service Warranty, running from the date of purchase, in accordance with the Consumer Rights Act 2015.",
  "Full details of what our warranty covers, what it does not cover, and how to submit a warranty claim are set out in our Returns, Refunds and Cancellation Policy. A summary of our warranty in plain language is also available on our dedicated Warranty page.",
];

// 10. Electrical and Electronic Equipment
export const electrical = [
  "As a seller of electrical and electronic equipment, Techno Vision takes its environmental responsibilities seriously. Products marked with the crossed out wheeled bin symbol should not be disposed of in general household waste at the end of their life.",
  "If you wish to dispose of an electrical item, please use a designated recycling point or contact your local council for guidance on electronic waste disposal in your area. By choosing a refurbished device from Techno Vision, you are already helping to extend the life of existing electronic equipment and reduce electronic waste.",
];

// 11. Intellectual Property
export const intellectualProperty = [
  "All content on our website, including text, graphics, logos, images, product descriptions, and the overall design and layout, is the property of Techno Vision or our licensors and is protected by copyright and other intellectual property laws.",
  "You may view and download content from our website for your own personal, non-commercial use only. You must not reproduce, copy, distribute, or otherwise use any content from our website for commercial purposes without our prior written consent.",
];

// 12. Our Liability to You
export const liability = [
  "Nothing in these terms excludes or limits our liability for death or personal injury caused by our negligence, for fraud or fraudulent misrepresentation, or for any other liability that cannot be excluded or limited under UK law.",
  "Subject to the above, Techno Vision will not be liable for any indirect or consequential loss arising from your use of our website or your purchase of any product, including but not limited to loss of profit, loss of data, or business interruption.",
  "Our total liability to you in connection with any order will not exceed the total amount paid by you for that order, except where this would conflict with your statutory rights or where liability cannot be excluded by law.",
  "We are not liable for any delay or failure to perform our obligations under these terms where the delay or failure results from circumstances beyond our reasonable control, including but not limited to courier delays, extreme weather, strikes, or other events outside our control.",
];

// 13. Data Protection and Privacy
export const dataProtection =
  "We take your privacy seriously. Full details of what personal data we collect, how we use it, who we share it with, and your rights under UK GDPR are set out in our Privacy and Cookie Policy, which forms part of these terms.";

// 14. Complaints
export const complaints =
  "If you are not satisfied with any aspect of your order or your experience with Techno Vision, please contact us directly so we can resolve the matter. Full details of our complaints process are set out in our Complaints Policy.";

// 15. Changes to These Terms
export const changes =
  "We may update these Terms and Conditions from time to time to reflect changes in our business, our products, or applicable law. Any changes will be published on this page with an updated revision date. Changes will not apply retrospectively to orders placed before the change was made.";

// 16. Governing Law
export const governingLaw =
  "These Terms and Conditions, and any dispute or claim arising out of or in connection with them, are governed by and construed in accordance with the law of England and Wales.";

// 17. Contact
export const contactIntro =
  "If you have any questions about these Terms and Conditions, please contact us using the details below.";

export const termsContactRows: ContactRow[] = [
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
    value: "Monday to Friday 10:00am to 5:00pm. Saturday 10:00am to 2:00pm.",
  },
  {
    icon: MapPin,
    label: "Registered Address",
    value: CONTACT.address.inline,
  },
];

// 18. Related Policies
export const relatedIntro =
  "These Terms and Conditions form part of a wider set of policies that together govern your use of our website and your purchase from us. Please also refer to:";

export const relatedPolicies: RelatedPolicy[] = [
  {
    label: "Returns, Refunds and Cancellation Policy",
    href: "/returns-refunds-cancellation",
  },
  { label: "Shipping and Delivery Policy", href: "/shipping-and-delivery-policy" },
  { label: "Privacy and Cookie Policy", href: "/privacy-policy" },
  { label: "Complaints Policy", href: "/complaints" },
  { label: "Payment Terms", href: "/payment-terms" },
  { label: "Product Condition Guide", href: "/product-condition-guide" },
  { label: "Warranty", href: "/warranty" },
];

// 19. FAQ intro
export const faqIntro =
  "The questions below cover the most common queries about our Terms and Conditions. Refer to the relevant section above for full details.";