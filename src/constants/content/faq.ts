import type { LucideIcon } from "lucide-react";
import {
  CreditCard,
  PackageCheck,
  RotateCcw,
  ShoppingCart,
  Truck,
} from "lucide-react";

export type FaqItem = { q: string; a: string };

export type FaqGroup = {
  category: string;
  icon: LucideIcon;
  items: FaqItem[];
};

// Grouped FAQs for the /frequently-asked-questions page.
export const siteFaqGroups: FaqGroup[] = [
  {
    category: "About Our Products",
    icon: PackageCheck,
    items: [
      {
        q: "What does refurbished mean?",
        a: "A refurbished device is a pre owned item that has been tested, inspected, and where needed repaired, before being resold. Every device we sell has been professionally tested by us and verified to be in full working order before dispatch, unless a fault is clearly disclosed on the listing.",
      },
      {
        q: "Are your products genuine?",
        a: "Yes. We sell genuine, original manufacturer branded products including Apple, Windows laptops, gaming laptops, gaming consoles, cameras and smartwatches. We do not rebrand or alter the manufacturer branding on any device.",
      },
      {
        q: "What is your grading system?",
        a: "We use a six tier grading system to describe the cosmetic condition of each device: New, Like New, Very Good, Good, Fair, and Stallone. Each grade is explained in detail in our Product Condition Guide, which also tells you what to expect in terms of appearance for the item you are buying.",
      },
      {
        q: "Do your product images show the exact item I will receive?",
        a: "No. Images shown on our website are for illustrative purposes and represent the general appearance of the product. As our products are refurbished, the cosmetic condition of the exact item you receive is determined by the condition grade selected on the product detail page at the time of purchase, as described in our Product Condition Guide, rather than by the image shown.",
      },
      {
        q: "What does the Stallone grade mean?",
        a: "Stallone is our grade for devices with the most cosmetic wear, including heavier scratches, scuffs or dents. These devices are fully tested and verified to work, but cosmetically show more signs of previous use than our other grades. It is a great option if you care more about performance than appearance and want the lowest possible price.",
      },
      {
        q: "Are accessories included with my order?",
        a: "Please check the individual product listing, as accessories included can vary by item. Any accessories included with your specific order will be clearly stated on the product listing before you buy.",
      },
      {
        q: "Are the accessories original?",
        a: "Not always. Where possible, we include original manufacturer accessories with your device. Where original accessories are not available, we provide a fully working and compatible generic alternative instead. In some cases we may include an original accessory even where a generic one was expected, but this cannot be guaranteed. Whether an accessory is original or generic will not affect its functionality, and all accessories included are tested to ensure they work properly with your device.",
      },
    ],
  },
  {
    category: "Ordering",
    icon: ShoppingCart,
    items: [
      {
        q: "How do I place an order?",
        a: "Simply browse our website, select the item and condition grade you want, and follow the checkout process. You will receive an order confirmation by email, WhatsApp, or both once your order and payment are confirmed.",
      },
      {
        q: "Can I cancel my order after placing it?",
        a: "Yes, especially if it has not yet been dispatched. Contact us as soon as possible via WhatsApp for the fastest response. If your order has already been dispatched, you can still return it under our 14 day statutory right or 30 day return policy once it arrives. Full details are in our Returns, Refunds and Cancellation Policy.",
      },
      {
        q: "Can I change my delivery address after ordering?",
        a: "Contact us immediately via WhatsApp, phone or email. If your order has not yet been dispatched we will update the address. Once dispatched, the address cannot be changed by us directly, though other options may be available. See our Shipping and Delivery Policy for full details.",
      },
    ],
  },
  {
    category: "Shipping and Delivery",
    icon: Truck,
    items: [
      {
        q: "Is delivery really free?",
        a: "Yes. We offer free delivery on every order across the UK, with no minimum spend required.",
      },
      {
        q: "How long does delivery take?",
        a: "It depends on the item. Each product listing shows the applicable delivery option, either Next Day, 2 Working Days, or 3 to 5 Working Days. Orders placed before 2:00 PM are usually dispatched the same working day.",
      },
      {
        q: "Do you deliver across the whole UK?",
        a: "Yes, including Northern Ireland, Scotland and the Isle of Wight. Remote or non standard areas may occasionally take slightly longer than our standard timeframes due to courier routing.",
      },
      {
        q: "Which couriers do you use?",
        a: "We use Royal Mail and DHL, chosen at our discretion depending on the item. We are unable to accommodate requests for a specific courier.",
      },
      {
        q: "What happens if I miss my delivery?",
        a: "Both Royal Mail and DHL will attempt redelivery and leave a notification card. If the parcel is returned to us, we will contact you to arrange redelivery or a refund. Full details are in our Shipping and Delivery Policy.",
      },
    ],
  },
  {
    category: "Returns and Warranty",
    icon: RotateCcw,
    items: [
      {
        q: "How long do I have to return an item?",
        a: "You have 30 days from delivery to return an item. The first 14 days are your statutory legal right, and the remaining period is our voluntary extended policy.",
      },
      {
        q: "Who pays for return postage?",
        a: "If you are returning an item because you changed your mind, you are responsible for return postage. If the item is faulty, damaged, or not as described, we will reimburse return postage up to £10 based on item type, within the first 30 days.",
      },
      {
        q: "Do I need to remove my iCloud or Google account before returning?",
        a: "Yes, for any return seeking a refund or replacement. This is mandatory and helps us process your return quickly. For warranty repairs it is strongly advised but not mandatory. Full details are in our Returns, Refunds and Cancellation Policy.",
      },
      {
        q: "What warranty do you offer?",
        a: "All our refurbished devices come with a 6 month Seller Service Warranty from the date of purchase, covering genuine hardware faults. The remedy is repair first, then replacement if repair is not possible.",
      },
      {
        q: "What does the warranty not cover?",
        a: "Our warranty does not cover accidental damage, screen damage, liquid damage, or damage caused by the customer. Full details are set out in our Returns, Refunds and Cancellation Policy.",
      },
      {
        q: "Can I get a refund if my device develops a fault after 30 days?",
        a: "Refunds are not available after 30 days. However genuine hardware faults within 6 months of purchase are covered under our warranty, and we will repair or replace the device.",
      },
    ],
  },
  {
    category: "Payment",
    icon: CreditCard,
    items: [
      {
        q: "What payment methods do you accept?",
        a: "We accept Visa, Mastercard, Apple Pay, Google Pay and PayPal, all processed securely through Stripe.",
      },
      {
        q: "Is it safe to pay on your website?",
        a: "Yes. All payments are processed by Stripe, a PCI DSS compliant payment processor. We never see or store your full card details.",
      },
      {
        q: "How long do refunds take?",
        a: "Once we initiate your refund, please allow 5 to 10 business days for card payments or 3 to 5 business days for PayPal. These timeframes depend on your bank and are outside our control.",
      },
    ],
  },
];

// FAQs shown at the foot of the Complaints Policy page.
export const complaintsFaqs: FaqItem[] = [
  {
    q: "Do I need to read your policies before raising a complaint?",
    a: "Yes, we strongly encourage you to read our relevant policies before raising a complaint. Our Returns, Refunds & Cancellation Policy, Shipping & Delivery Policy, and other policies are available at localhost:3000. Many concerns can be resolved quickly by referring to the relevant policy. Complaints found to fall outside our policies and your statutory rights will not be upheld, though we will always explain our decision clearly. See Section 1.",
  },
  {
    q: "How do I make a complaint?",
    a: "Contact us via WhatsApp on +44 20 0000 0000. This is the fastest way to raise and resolve any issue. You can also call the same number, email support@technovision.example, or write to us at our London address. Please include your order number, a description of the issue, and what outcome you are looking for. See Section 2.",
  },
  {
    q: "What happens if my complaint is outside your policies?",
    a: "All complaints are assessed against our published policies and UK consumer law. If our investigation finds your complaint falls outside the scope of our policies and your statutory rights, we will inform you clearly in writing and explain the reasons. We always encourage customers to review our policies first to understand what is and is not covered. See Sections 1 and 4.3.",
  },
  {
    q: "How quickly will you respond to my complaint?",
    a: "We aim to acknowledge all complaints on the same day or within one working day. For standard complaints we aim to provide a full response within 5 working days. For formal complaints, we acknowledge within 2 working days and provide a full written response within 14 calendar days. See Sections 4 and 5.",
  },
  {
    q: "What is a formal complaint and how do I make one?",
    a: "If your complaint is not resolved through our standard customer service process, you can escalate it as a formal complaint by emailing support@technovision.example or writing to us at 123 Example Street, London, EC1A 1AA. Please mark your message clearly as 'Formal Complaint' and include your full name, order number, and a description of the issue. See Section 4.4.",
  },
  {
    q: "What if my complaint is still not resolved after the formal process?",
    a: "If you feel your complaint has not been adequately resolved after following our full complaints process, you may seek independent guidance from relevant consumer advisory services available in the United Kingdom. See Section 6.",
  },
  {
    q: "How long does the complaints process take?",
    a: "Most complaints are resolved at the first point of contact, often on the same day. More complex complaints may take longer; we will always keep you updated. Formal complaints receive a full written response within 14 calendar days. See Section 5.",
  },
  {
    q: "Can I make a complaint about a return, refund, or warranty claim?",
    a: "Yes. If you are not satisfied with the outcome of a return, refund, or warranty claim, please contact us directly and we will review the matter. Please read our Returns, Refunds & Cancellation Policy at localhost:3000/returns first, as it sets out exactly what is covered and what is not.",
  },
];

// FAQs shown at the foot of the Payment Terms page.
export const paymentFaqs: FaqItem[] = [
  {
    q: "What payment methods do you accept?",
    a: "We accept Visa, Mastercard, Apple Pay, Google Pay and PayPal. All payments are processed securely through Stripe at checkout. See Section 1.",
  },
  {
    q: "When will my card be charged?",
    a: "Payment is taken in full at the point you place your order. Your order will not be processed until payment has been successfully received. See Section 2.",
  },
  {
    q: "Is it safe to enter my card details on your website?",
    a: "Yes. All payments are processed by Stripe, a PCI DSS compliant payment processor. Your card details are sent directly and securely to Stripe and are never stored on our systems. See Section 3.",
  },
  {
    q: "Do you store my card details?",
    a: "No. We never store your full card number, expiry date or security code. All sensitive payment data is handled exclusively by Stripe. See Section 3.",
  },
  {
    q: "Why was my payment declined?",
    a: "Declined payments are determined by your card issuer or bank, not by us. Common reasons include insufficient funds, incorrect card details, or your bank's own fraud checks. Please check your details and try again, or contact your bank. See Section 5.",
  },
  {
    q: "Do you offer Buy Now Pay Later such as Klarna or Clearpay?",
    a: "Not currently. If this changes in the future, this page will be updated to reflect any new payment options. See Section 1.",
  },
  {
    q: "How long does a refund take?",
    a: "Once a refund is initiated, please allow 5 to 10 business days for card payments such as Visa, Mastercard, Apple Pay and Google Pay, or 3 to 5 business days for PayPal. See Section 7.",
  },
  {
    q: "What if I am owed return postage reimbursement?",
    a: "Return postage reimbursement cannot be processed through Stripe as it falls outside the original transaction. We will contact you to arrange a separate payment by bank transfer or PayPal. See Section 6.",
  },
  {
    q: "Will you ever ask for my card details directly over WhatsApp or email?",
    a: "No, never. We never ask for full card details outside of our secure checkout. If you receive any message claiming to be from us asking for this information, please do not respond and contact us directly to verify. See Section 8.",
  },
  {
    q: "Are prices on your website inclusive of VAT?",
    a: "Yes, all prices are displayed in GBP and are inclusive of VAT where applicable, unless stated otherwise on the product listing. See Section 4.",
  },
];

// FAQs shown at the foot of the Returns, Refunds & Cancellation Policy page.
export const returnsFaqs: FaqItem[] = [
  {
    q: "How long do I have to return an item?",
    a: "You have 30 days from the date of delivery to return an item. Within the first 14 days this is your statutory legal right. From day 15 to day 30 it is our voluntary extended return policy. After 30 days only our 6-month warranty applies and refunds are no longer available. See Sections 4 and 5.",
  },
  {
    q: "Can I cancel my order before it is dispatched?",
    a: "Yes. Contact us immediately via WhatsApp on +44 20 0000 0000. This is the fastest way to stop a same-day dispatch. Orders placed before 2:00 PM are dispatched the same day so speed is essential. If confirmed before dispatch we will cancel and issue a full refund straight away. See Section 2.",
  },
  {
    q: "I changed my mind. Can I return it and do I need to pay for return postage?",
    a: "Yes you can return it: within 14 days as a statutory right, or up to 30 days under our voluntary policy. However for change of mind or accidental order returns you are responsible for all return postage costs at all times. We do not cover return postage for change of mind returns. See Sections 3.8 and 4.2.",
  },
  {
    q: "Do you ever cover return postage?",
    a: "Yes, but only within the first 30 days from purchase and only where the issue is our responsibility, such as a confirmed fault, defect, Dead on Arrival, or item not as described. In those cases we reimburse up to £10 based on the item type. After day 30 all return postage is the customer's responsibility regardless of reason. See Section 3.8.",
  },
  {
    q: "What condition does the item need to be in when I return it?",
    a: "The item must be returned in the same condition as at the time of original purchase. If you have caused additional damage or significant degradation, a deduction will be applied or the return may be declined. Minor damage: 20%–50% deduction. Screen or major damage: 60%–85% deduction. Unrecoverable damage: up to 100% deduction and return eligibility may be lost. See Section 3.5.",
  },
  {
    q: "I damaged the screen after buying. Can I still return it?",
    a: "You can return the item but screen damage caused by the customer will result in a deduction of 60%–85% from your refund depending on the extent of damage and repair cost for that specific device. If the damage is unrecoverable, you may receive no refund. Our technicians will assess and notify you in writing before processing. See Sections 3.5 and 4.3.",
  },
  {
    q: "How should I package my return?",
    a: "If you still have the original packaging your item arrived in please use it; it was designed for that specific device. If not, use a sturdy box with bubble wrap around the device on all sides, especially for expensive items like MacBooks or iPads. Seal securely with parcel tape. Poor packaging that causes transit damage may be treated as additional customer-caused damage. See Section 3.4.",
  },
  {
    q: "Do I need to remove my iCloud or Google account before returning?",
    a: "Yes. For all refund and replacement returns, removing your iCloud account, disabling Find My Device, and clearing all personal data is mandatory. Failure to do so will pause your refund until resolved. For warranty repair returns it is not mandatory but strongly advised. See Section 3.6.",
  },
  {
    q: "What if I cannot remove my iCloud account because the device is faulty?",
    a: "Contact us before returning the item. Explain the situation and we will advise you. Once received, our technicians will inspect it and communicate the outcome. In many cases locks can be removed remotely; we will guide you through this. If still not possible, we will return the device to you for direct unlocking. Do not return without contacting us first. See Section 3.6.",
  },
  {
    q: "How long does it take to receive my refund?",
    a: "Once we initiate the refund via Stripe, allow 5–10 business days for Visa, Mastercard, Apple Pay, or Google Pay and 3–5 business days for PayPal. Some banks may take up to 15 business days. You will be notified via WhatsApp, SMS, or email as soon as we initiate the refund. See Section 7.1.",
  },
  {
    q: "What is covered under the 6-month warranty?",
    a: "Our 6-month warranty from the date of purchase covers hardware faults not caused by the customer that were not present at the time of sale. It does not cover accidental damage, liquid damage, screen damage caused by the customer, or normal wear and tear. The remedy is repair first then replacement; no refunds after 30 days. See Section 6.",
  },
  {
    q: "Can I get a refund after 30 days if my device develops a fault?",
    a: "No, refunds are not available after 30 days. However if your device develops a genuine hardware fault within 6 months of purchase our warranty covers you and we will repair or replace the device. See Section 6.",
  },
  {
    q: "What happens if no one is home when my order is delivered?",
    a: "Royal Mail will attempt redelivery the next working day and leave a 'Something for You' card. DHL will make up to two attempts and may hold the parcel at a local Service Point. If returned to us we will contact you to arrange redelivery or a refund. You can also rebook directly with the courier using your tracking number. See Section 2.4.",
  },
  {
    q: "My item arrived damaged. What should I do?",
    a: "Contact us immediately, ideally the same day and no later than 24 hours after delivery. Transit damage reported after 24 hours cannot be attributed to shipping and will be assessed as customer-caused damage. Report immediately via WhatsApp for the fastest response. See Section 8.1.",
  },
  {
    q: "What information must I include when returning an item?",
    a: "Include a note inside the parcel with: your full name, order number, phone number, email address, item name and model, and reason for return. Missing information may cause delays. See Section 3.3.",
  },
  {
    q: "What is the return address?",
    a: "Techno Vision, 123 Example Street, London, England, EC1A 1AA. Always contact us via WhatsApp before sending any return. See Section 3.2.",
  },
  {
    q: "How do I start a return or warranty claim?",
    a: "The fastest way is WhatsApp on +44 20 0000 0000. You can also call the same number (Mon–Fri 10am–5pm, Sat 10am–2pm) or email support@technovision.example. Always contact us before sending anything back. See Section 3.1.",
  },
];

// FAQs shown at the foot of the Privacy & Cookie Policy page.
export const privacyFaqs: FaqItem[] = [
  {
    q: "What personal data do you collect about me?",
    a: "We collect data you provide when placing an order such as your name, contact details, delivery address and payment information. We may also contact you via email, WhatsApp, phone or SMS to collect or verify information for order related purposes such as returns, replacements or address updates. See Section 2.",
  },
  {
    q: "Do you sell my personal data to anyone?",
    a: "No. We will never sell your personal data to any third party under any circumstances. We only share it with partners who help us fulfil your order, such as Stripe for payments and Royal Mail or DHL for delivery. See Section 5.",
  },
  {
    q: "How do you handle my payment data?",
    a: "All payments are processed securely by Stripe, which is PCI DSS compliant. We do not store your full card details on our systems. See Section 5 for more details on Stripe.",
  },
  {
    q: "Do you use cookies on your website?",
    a: "We currently use only strictly necessary cookies that are essential for our checkout to work, including cookies set by Stripe for fraud prevention during payment. We do not use analytics, performance or marketing cookies at this time. See Section 9.",
  },
  {
    q: "Do I need to accept cookies before using your website?",
    a: "No. Since we only use strictly necessary cookies, there is no cookie consent banner currently required on our website. If we introduce non-essential cookies in the future, we will add a consent option at that time. See Section 9.4.",
  },
  {
    q: "What happens to my personal data if I return a device?",
    a: "We strongly advise removing all personal data and accounts from any device before returning it. If personal data is found on a returned device we will not access it beyond what is necessary and will securely wipe it as part of our process. See Section 6.",
  },
  {
    q: "Why might you contact me via WhatsApp, email or phone after my order?",
    a: "We may contact you to confirm delivery address details, process a return or replacement, handle a warranty claim, or for other order related purposes. We only collect the information necessary to complete the relevant process. See Section 2.",
  },
  {
    q: "How long do you keep my data?",
    a: "It depends on the type of data. Order and transaction records are kept for 7 years as required by HMRC. Customer communications are kept for 3 years. See Section 7 for the full retention table.",
  },
  {
    q: "Can I request a copy of my personal data?",
    a: "Yes. Under UK GDPR you have the right to access all personal data we hold about you. Contact us at support@technovision.example and we will respond within one month. See Section 8.",
  },
  {
    q: "Can I ask you to delete my data?",
    a: "Yes. You have the right to request erasure of your personal data in certain circumstances. Please note that some data must be kept by law for a minimum period such as transaction records for HMRC. Contact us at support@technovision.example. See Section 8.",
  },
  {
    q: "Can I opt out of marketing emails?",
    a: "Yes. You can unsubscribe from marketing emails at any time by clicking the unsubscribe link in any email we send or by contacting us directly. This will not affect order confirmations or other service emails. See Section 11.",
  },
  {
    q: "How do I complain about how you have handled my data?",
    a: "Please contact us first at support@technovision.example and we will do our best to resolve your concern. If you remain unsatisfied, you have the right to raise your concern with the relevant data protection supervisory authority. See Section 14.",
  },
];

// FAQs shown at the foot of the Shipping & Delivery Policy page.
export const shippingFaqs: FaqItem[] = [
  {
    q: "How much does delivery cost?",
    a: "Delivery is completely free on all orders within the United Kingdom. There is no minimum order value and no delivery charge at checkout. See Section 1.",
  },
  {
    q: "How quickly will my order be dispatched?",
    a: "Orders placed before 2:00 PM on a working day are dispatched the same day. Orders placed after 2:00 PM are dispatched the next working day. Working days are Monday to Friday, excluding Bank Holidays. See Section 2.",
  },
  {
    q: "What delivery options are available?",
    a: "We offer three delivery options: Next Day, 2 Working Days, and 3–5 Working Days. The applicable option for each item is clearly displayed on the product listing page before you purchase. See Section 2.",
  },
  {
    q: "Which courier will deliver my order?",
    a: "We use Royal Mail and DHL as our primary couriers. The courier used for your specific order is chosen at our sole discretion based on the item and delivery requirements. We may change couriers at any time. We do not accept requests to use a specific courier preferred by the customer. See Section 3.",
  },
  {
    q: "Will I receive tracking information?",
    a: "Yes. Once your order has been dispatched, you will receive a dispatch confirmation and tracking reference number via email, WhatsApp, SMS, or a combination of these. You can track your order on the Royal Mail website (www.royalmail.com/track-your-item) or DHL website (www.dhl.com/gb-en/home/tracking.html). See Section 4.3.",
  },
  {
    q: "Will I receive an order confirmation?",
    a: "Yes. Once your order is placed and payment confirmed, you will receive an order confirmation via email, WhatsApp, or both. Please ensure your contact details and delivery address are correct at checkout. See Section 4.1.",
  },
  {
    q: "Can I change my delivery address after placing an order?",
    a: "Please contact us immediately via WhatsApp, phone, or email as soon as possible. If your order has not yet been dispatched, we will do our best to update the address. Once dispatched, we are unable to change the address on our end. Your options are: accept delivery at the original address; request return to sender (not always possible, depending on the courier and delivery stage); or rebook or redirect delivery directly with the courier using your tracking reference. Please always contact us first so we can log the matter and assist you. See Section 4.2.",
  },
  {
    q: "Do you deliver outside the UK?",
    a: "No. We deliver to UK addresses only. We do not offer international shipping or delivery outside of the United Kingdom. See Section 5.",
  },
  {
    q: "Do you deliver to Northern Ireland, Scotland, or remote areas?",
    a: "Yes, we deliver to all UK addresses including Northern Ireland (BT postcodes), Scotland, the Isle of Wight, and all other areas of England and Wales. Please note that deliveries to remote or geographically non-standard areas may take slightly longer than our standard timeframes due to courier routing. See Section 5.",
  },
  {
    q: "What happens if I miss my delivery?",
    a: "Usually, Royal Mail will attempt redelivery the next working day and leave a 'Something for You' card. DHL may make up to two attempts and may hold the parcel at a local Service Point for collection. If the parcel is returned to us, we will contact you to arrange redelivery or a refund. You can also rebook delivery directly with the courier using your tracking number. See Section 6.",
  },
  {
    q: "My order has not arrived. What should I do?",
    a: "First, check your tracking information using the reference sent to you after dispatch. If your tracking shows the parcel has been delivered but you have not received it, or if tracking shows no movement for more than 2 working days, please contact us immediately via WhatsApp or email and we will investigate with the courier on your behalf. See Section 7.",
  },
  {
    q: "My item arrived damaged. What do I do?",
    a: "Contact us immediately, ideally on the same day and no later than 24 hours after delivery. Transit damage reported after 24 hours cannot be attributed to shipping. Contact us via email, whatsApp on +44 20 0000 0000 straight away. For full details see our Returns, Refunds & Cancellation Policy at localhost:3000/returns.",
  },
  {
    q: "Can I request a specific courier for my order?",
    a: "No. We do not accept requests to use a customer-preferred courier or delivery service. Our courier is chosen at our sole discretion. See Section 3.3.",
  },
  {
    q: "What happens if my order is delayed?",
    a: "If you have not received your order within the delivery timeframe shown on your product listing, please contact us immediately. We will log and begin tracking the matter with the courier. Please note that courier companies have a mandatory waiting period; we may need to allow up to 10 working days after the expected delivery date before a formal claim can be raised. We will keep you fully informed and resolve your case as quickly as possible. See Section 7.",
  },
];

// FAQs shown at the foot of the Terms and Conditions page.
export const termsFaqs: FaqItem[] = [
  {
    q: "Do these terms affect my statutory rights?",
    a: "No. Nothing in these Terms and Conditions affects your statutory rights as a consumer under UK law. Where our policies offer greater benefit than your statutory rights, such as our 30 day return window, our policy applies.",
  },
  {
    q: "When is a contract formed between us?",
    a: "A contract is formed once we send you an order confirmation by email, WhatsApp, or both, confirming we have accepted your order. See Section 5.",
  },
  {
    q: "Can you cancel my order after I have paid?",
    a: "Yes, in limited circumstances such as a pricing error, stock unavailability, or suspected fraud. If we cancel your order after payment, we will issue a full refund. See Section 5.",
  },
  {
    q: "Where can I find your returns and refund process?",
    a: "Full details are in our Returns, Refunds and Cancellation Policy, which covers cancellation before dispatch, your 14 day statutory right, our voluntary 30 day return window, and our 6 month warranty. See Section 8.",
  },
  {
    q: "What if there is a pricing error on a product?",
    a: "If we discover a pricing error after you place an order, we will contact you and give you the choice to proceed at the correct price or cancel for a full refund. See Section 4.",
  },
  {
    q: "Are your products guaranteed to work?",
    a: "Yes. All products are professionally tested and verified to be in full working order before dispatch, unless a specific fault is disclosed on the listing. Cosmetic condition is described using our Product Condition Guide. See Section 3.",
  },
  {
    q: "Can I use images or content from your website?",
    a: "You may view and download content for personal, non-commercial use only. Reproducing or using our content commercially without written consent is not permitted. See Section 11.",
  },
  {
    q: "What law governs these terms?",
    a: "These terms are governed by the law of England and Wales. See Section 16.",
  },
];

// FAQs shown at the foot of the Warranty page.
export const warrantyFaqs: FaqItem[] = [
  {
    q: "How long is the warranty?",
    a: "6 months from the date of purchase, included free with every device we sell.",
  },
  {
    q: "Do I need to register my warranty?",
    a: "No. It is automatically included with your purchase. There is nothing to register or activate.",
  },
  {
    q: "Will I get a refund if my device develops a fault?",
    a: "Refunds are only available within our 30 day return window. After that, our warranty covers repair or replacement, not a refund.",
  },
  {
    q: "Does the warranty cover a cracked screen?",
    a: "No. Screen damage, liquid damage, and accidental damage are not covered. The warranty covers genuine hardware faults, not damage caused after delivery.",
  },
  {
    q: "Do I need to remove my iCloud account before sending my device in for repair?",
    a: "It is not mandatory for warranty repairs, but it is strongly recommended as it helps us inspect and fix your device more quickly.",
  },
  {
    q: "What if my accessory stops working?",
    a: "Contact us first. Often we can send a replacement with photo proof, no return needed. After 30 days, faulty accessories are covered by repair or replacement under warranty.",
  },
  {
    q: "Who pays for return postage on a warranty claim?",
    a: "For claims made after the first 30 days, return postage is the customer's responsibility. We recommend a tracked service.",
  },
];