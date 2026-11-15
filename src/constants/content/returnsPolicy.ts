import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import type { ContactRow } from "@/constants/contact";
import { CONTACT } from "@/constants/contact";

export type PolicyTableData = { headers: string[]; rows: string[][] };
export type LeadItem = { lead: string; text: string };
export type Callout = { title: string; paragraphs: string[] };

// Reusable contact method lines (Email / WhatsApp / Phone), shown in 2.2 and 3.1.
export const contactMethods = [
  `Email: ${CONTACT.email.value} (primary, fastest response)`,
  `WhatsApp: ${CONTACT.whatsapp.value}`,
  `Phone: ${CONTACT.phone.value} (Mon–Fri 10:00am–5:00pm, Sat 10:00am–2:00pm)`,
];

// ---------------------------------------------------------------------------
// Statutory notice + overview
// ---------------------------------------------------------------------------
export const statutoryNotice: Callout = {
  title: "Your Statutory Rights: Important Notice",
  paragraphs: [
    "This policy is provided in addition to, and does not affect, your statutory rights under the Consumer Rights Act 2015 and the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013.",
    "Under the Consumer Contracts Regulations 2013, you have the legal right to cancel any online order within 14 days of receiving your goods for any reason. This right cannot be removed or restricted by any seller.",
    "Where our voluntary 30-day return policy offers greater benefits than your statutory rights, our policy applies. In all other respects, your statutory rights remain fully intact.",
  ],
};

export const overview = [
  "At Techno Vision, we are committed to ensuring every customer is completely satisfied with their purchase. We operate a clear, fair, and legally compliant returns, refunds, and cancellation process for all orders placed through our website, localhost:3000.",
  "Every refurbished device we sell is professionally tested, fully inspected, and verified to be in complete working order before it leaves us. Cosmetic condition is described accurately in accordance with our Product Condition Guide, so you always know exactly what to expect before you buy.",
  "Our policy is structured across four stages: cancellation before dispatch, your statutory 14-day right, our voluntary 30-day returns, and our 6-month seller service warranty. Each is clearly set out below.",
];

export const frameworkTable: PolicyTableData = {
  headers: ["Stage", "Type", "Key Points"],
  rows: [
    [
      "Before Dispatch",
      "Order Cancellation",
      "Full refund: order cancelled before dispatch. Contact us immediately.",
    ],
    [
      "Days 1–14 (Statutory Period)",
      "Statutory Cancellation Right / Change of Mind",
      "Change of mind: customer pays return postage. Fault/defect/DOA: we reimburse up to £10 based on item type. Full refund subject to item condition on return.",
    ],
    [
      "Days 15–30 (Voluntary Period)",
      "Voluntary Extended Returns (Techno Vision Policy)",
      "Change of mind: customer pays return postage. Fault/defect: we reimburse up to £10 based on item type. Refund or replacement subject to item condition.",
    ],
    [
      "Days 31–180 (6 months from purchase date)",
      "Six-Month Seller Service Warranty",
      "Customer pays all return postage; we do not reimburse after day 30. Repair or replacement only. No refunds after day 30.",
    ],
  ],
};

// ---------------------------------------------------------------------------
// 2. Order Cancellation Before Dispatch
// ---------------------------------------------------------------------------
export const s2Intro =
  "If you wish to cancel your order, please contact us as soon as possible before the item is dispatched. Cancelling before dispatch is the quickest and simplest way to receive a full refund; no return shipment is required.";

export const dispatchIntro = "We dispatch orders as follows:";

export const dispatchBullets = [
  "Orders placed before 2:00 PM are dispatched the same working day. Delivery expected the following working day.",
  "Orders placed after 2:00 PM are dispatched the next working day. Delivery expected the day after.",
];

export const dispatchNote =
  "Each product listing on our website clearly states the applicable delivery timeframe for that specific item. Timeframes may vary; specialist or high-value items may require additional processing time. Given that orders placed before 2:00 PM are dispatched the same day, please contact us immediately via WhatsApp if you wish to cancel.";

export const cancelIntro =
  "Contact us immediately using one of the following methods. WhatsApp is our fastest channel and the most effective way to stop a same-day dispatch:";

export const cancelConfirm =
  "If your cancellation is confirmed before dispatch, we will cancel your order immediately and issue a full refund to your original payment method. You will be notified by WhatsApp, SMS, email, or a combination of these.";

export const dispatchedIntro =
  "Once dispatched, we are unable to cancel the order or intercept the delivery. You have two options:";

export const dispatchedOptions: LeadItem[] = [
  {
    lead: "Refuse the delivery:",
    text: "Decline to accept the parcel at the door. The courier will return it to us. Once received and inspected, we will process your refund in accordance with this policy.",
  },
  {
    lead: "Accept the delivery and return the item:",
    text: "Accept the parcel and then contact us to initiate a return under your 14-day statutory cancellation right, as set out in Section 4.",
  },
];

export const dispatchedNote =
  "Once dispatched, the standard return process applies. All conditions regarding item condition, damage, and account locks set out in Section 3 will apply upon inspection.";

export const failedDeliveryIntro =
  "If our courier (Royal Mail or DHL) is unable to deliver your order because no one is available at the delivery address, the following process applies:";

export const royalMailBullets = [
  "Royal Mail will leave a 'Something for You' card at your address with instructions and your tracking reference.",
  "They will automatically attempt redelivery on the next working day.",
  "If the second attempt also fails, the item is held at your local Royal Mail Customer Service Point or Post Office for up to 18 days.",
  "You can arrange a free redelivery to your address or collect from your local branch with valid ID.",
  "If uncollected and no redelivery is arranged within the retention period, Royal Mail will return the item to us.",
];

export const dhlBullets = [
  "DHL will leave a notification card or send an SMS/email notification after a failed delivery attempt.",
  "DHL will make up to two delivery attempts. After the second failed attempt, the parcel may be held at a local DHL Service Point for collection.",
  "You may be able to rebook delivery directly with DHL using your tracking number via their website or app.",
  "If the parcel is not collected or redelivery not arranged within the retention period, DHL will return it to us.",
];

export const parcelReturnedCallout: Callout = {
  title: "Important: Parcel Returned to Us by Courier",
  paragraphs: [
    "If your parcel is returned to us by Royal Mail or DHL following failed delivery attempts, we will contact you promptly via WhatsApp, SMS, or email to discuss your options.",
    "Option 1 (Redelivery): We will arrange redelivery where possible. Please note that additional delivery charges may apply for re-dispatched orders.",
    "Option 2 (Refund): We will process a refund to your original payment method. Please note that non-recoverable outbound delivery costs may be deducted where applicable.",
    "If you are able to rebook delivery directly with the courier using your tracking number before the parcel is returned to us, we encourage you to do so. Contact us if you need assistance.",
  ],
};

// ---------------------------------------------------------------------------
// 3. How to Return an Item
// ---------------------------------------------------------------------------
export const s3Intro =
  "The following instructions apply to every return and warranty claim regardless of the reason or period. Please read this section carefully before dispatching any item back to us.";

export const s31Emphasis =
  "Contacting us before initiating any return is mandatory for all periods.";

export const s31Para =
  "Please contact us via WhatsApp, phone, or email before dispatching any item. This is required so we can confirm your return authorisation, provide the correct return address and instructions, and ensure your return is processed without unnecessary delay. Returns received without prior authorisation may result in processing delays. We do not offer a collection service. You can reach us via any of the following methods:";

export const returnAddressLines = [
  "Techno Vision",
  "123 Example Street",
  "London, England",
  "EC1A 1AA",
];

export const returnAddressNote =
  "Important Note: We strongly recommend using a tracked postal service for all returns. Royal Mail Tracked 24 or an equivalent service is advised. Please retain your proof of postage until your return has been fully resolved. Techno Vision cannot accept liability for items lost or damaged in transit during return.";

export const requiredInfoIntro =
  "You must include the following information on a clearly written note inside the parcel for every return:";

export const requiredInfo = [
  "Your full name",
  "Order number",
  "Phone number",
  "Email address",
  "Name and model of the item being returned",
  "Reason for return (e.g. change of mind, fault description, damage details)",
];

export const requiredInfoNote =
  "Techno Vision cannot be held responsible for delays caused by missing or incomplete return information.";

export const packagingIntro =
  "Proper packaging is essential to ensure your item arrives back to us safely and without additional damage in transit. Please follow the guidance below when preparing your return:";

export const packagingOriginal: LeadItem = {
  lead: "Use the original packaging where possible.",
  text: "If you still have the packaging your item was delivered in, please use it for your return. It was designed to protect that specific device during transit and is the safest option.",
};

export const packagingNoOriginalIntro =
  "If the original packaging is no longer available:";

export const packagingNoOriginal = [
  "Use a sturdy box or padded envelope of an appropriate size for the device.",
  "For all devices: wrap the item securely in bubble wrap, ensuring all sides, corners, and edges are protected.",
  "For expensive, fragile, or high-value devices: apply multiple layers of bubble wrap around the device and use additional padding material inside the box to prevent movement during transit.",
  "Seal all edges and openings of the packaging securely with strong parcel tape.",
  "Ensure the return address label is clearly visible and securely attached to the outside of the parcel.",
];

export const packagingCallout: Callout = {
  title: "Important: Packaging Responsibility",
  paragraphs: [
    "Techno Vision cannot accept liability for any damage caused to returned items during transit as a result of inadequate or insufficient packaging. If a returned item arrives damaged due to poor packaging, this may be treated as additional customer-caused damage and will be assessed as part of the return inspection.",
    "Please take care when packaging your return, especially for high-value items such as MacBooks, iPads, iMacs, and gaming laptops. The cost of packaging materials is far less than the cost of a damaged device.",
  ],
};

export const conditionScope =
  "This applies to all returns across all periods: statutory 14-day, voluntary 30-day, and the 6-month warranty period.";

export const conditionMain =
  "The item must be returned in the same condition as at the time of original purchase.";

export const conditionPara =
  "This means the item must show no additional damage, deterioration, or degradation beyond what was present and accurately described in the original product listing at the time of sale. Normal, careful handling of the device to inspect and assess it is acceptable. Any additional wear, damage, or deterioration caused by the customer after purchase is not.";

export const conditionDamagedIntro =
  "If the item has been degraded or damaged by the customer after purchase:";

export const conditionDamaged: LeadItem[] = [
  {
    lead: "Minor degradation or recoverable damage:",
    text: "A partial refund deduction will be applied based on the cost of recovery and the reduction in resale value. Deductions range from 20%–50% for minor physical or non-screen damage and 60%–85% for screen damage or major damage.",
  },
  {
    lead: "Major or unrecoverable degradation:",
    text: "The item loses return eligibility entirely. Under the statutory 14-day period this results in a deduction of up to 100% (a £0 refund, as permitted under CCR 2013 Reg 34(9)). Under the voluntary 30-day period and beyond, the return will be declined outright.",
  },
];

export const practicalExample: Callout = {
  title: "Practical Example",
  paragraphs: [
    "A customer purchases a device graded as Very Good condition. After 25 days, they contact us to return it. Upon receipt and inspection, our technicians determine that the device now has additional screen damage and new scratches to the body that were not present at the time of sale.",
    "In this case, a deduction of 60%–85% will be applied for the screen damage, reflecting both the repair cost and the reduction in resale value. If the damage is so severe that the device cannot be recovered or resold, the return will result in a £0 refund and return eligibility is lost.",
    "Our technicians will assess the condition and communicate the outcome in writing via WhatsApp, SMS, or email before any refund is processed.",
  ],
};

// 3.6 Data / account removal
export const dataRemovalRefundEmphasis =
  "For refund and replacement returns: mandatory.";

export const dataRemovalRefundIntro =
  "Before returning any item for a refund or replacement, you must fully remove all personal data and deactivate all account-based security features. This includes:";

export const dataRemovalRefundList = [
  "Apple ID and iCloud account: Find My iPhone, Find My Mac (FMM), and Find My Device must be fully disabled and removed",
  "Google account and Android Factory Reset Protection (FRP)",
  "Microsoft account and BitLocker encryption",
  "Any MDM (Mobile Device Management) or enterprise management profiles",
  "All personal files, photographs, messages, and application data",
];

export const dataRemovalRefundNote =
  "Returning a device with any active locks or personal data will pause processing of your refund or replacement. We will notify you via WhatsApp, SMS, or email and request you resolve this before we proceed.";

export const dataRemovalWarrantyEmphasis =
  "For warranty repair returns: strongly advised but not mandatory.";

export const dataRemovalWarrantyPara =
  "Active cloud accounts and remote security locks can restrict our ability to fully inspect, diagnose, and repair your device. We strongly advise removing and deactivating all accounts and security locks before returning any device for repair. Techno Vision cannot be held responsible for delays in completing a repair caused by active security restrictions that were not removed prior to return.";

export const dataRemovalUnableIntro =
  "If you are unable to remove or deactivate locks due to any issues before returning for repair:";

export const dataRemovalUnablePara1 =
  "Please contact us before returning the item. Do not return the device without contacting us first. Once we have confirmed your return, you may send the device to us and our technicians will carry out a full inspection upon receipt.";

export const dataRemovalUnablePara2 =
  "Following inspection, once we have addressed the defect preventing access, we will contact you via WhatsApp, SMS, email, or a combination of these with guidance on how to remove or deactivate the lock remotely. In many cases, locks can be removed remotely without the device being physically present. For example:";

export const dataRemovalRemoteList = [
  "iCloud / Find My iPhone / Find My Mac: can be removed remotely by signing in to iCloud.com, selecting the device, and choosing to remove it from your account",
  "Google Account / Find My Device (Android): can be managed and removed remotely via myaccount.google.com or the Find My Device portal",
  "Microsoft Account / BitLocker: can be managed remotely via account.microsoft.com",
  "MDM / Enterprise Profiles: may require contacting your organisation's IT administrator to remove remotely",
];

export const dataRemovalAfterGuidance =
  "If you are able to remove the lock remotely after receiving our guidance, please do so promptly so that we can proceed with the inspection and repair without further delay.";

export const dataRemovalSevereIntro =
  "If the device is so defective that neither the lock can be removed remotely nor we are able to access the device for inspection:";

export const dataRemovalSevere = [
  "We will notify you of this situation via WhatsApp, SMS, or email. In such cases, we will first carry out repair work to address the defect preventing access. Once the defect has been resolved and the device is accessible, we will inform you and request that you remove or deactivate the lock remotely at that stage. We will then proceed with the full inspection and repair. You will be kept informed throughout this process.",
  "If, after the defect has been resolved, you are still unable to remove or deactivate the lock remotely, we will return the device to you so that you can unlock it directly. Once the device has been fully unlocked and all account locks and personal data have been removed, you may return it to us again for repair, replacement, or refund in accordance with this policy and subject to the applicable return period at that time.",
];

// 3.7 Damage types
export const damageTypesIntro =
  "The following types of damage, if found during inspection and determined to have occurred after delivery, will affect your return eligibility as set out in Section 3.5:";

export const damageTypesTitle = "Damage Types That Affect Return Eligibility";

export const damageTypes = [
  "Physical damage: cracks, dents, breaks, or structural damage to the device body or frame",
  "Screen damage: cracked, shattered, scratched, or otherwise damaged display",
  "Accidental damage: caused by drops, impacts, or mishandling by the customer",
  "Liquid damage: caused by exposure to water, moisture, or any liquid",
  "Fire damage: caused by exposure to heat, fire, or extreme temperatures",
  "Any other damage or deterioration caused by the customer after delivery",
];

export const damageDeduction =
  "Deduction: 20%–50% for minor physical/non-screen damage | 60%–85% for screen or major damage | Up to 100% for unrecoverable damage";

// 3.8 Return postage
export const postageIntro =
  "The following table clearly sets out who is responsible for return postage costs in each scenario:";

export const postageTable: PolicyTableData = {
  headers: ["Period", "Return Reason", "Who Pays Return Postage"],
  rows: [
    [
      "Days 1–14",
      "Change of mind / accidental order",
      "Customer pays; we do not cover this",
    ],
    [
      "Days 1–14",
      "Fault, defect, DOA, or item not as described",
      "We reimburse up to £10 based on item type, upon receipt and inspection",
    ],
    ["Days 15–30", "Change of mind", "Customer pays; we do not cover this"],
    [
      "Days 15–30",
      "Fault, defect, or item not as described",
      "We reimburse up to £10 based on item type, upon receipt and inspection",
    ],
    [
      "Days 31–180 (6 Months Warranty)",
      "Any reason including hardware fault",
      "Customer pays; we do not cover return postage after day 30",
    ],
  ],
};

export const postagePara = [
  "Where we reimburse return postage, the reimbursement will be processed following receipt and inspection of the returned item and will be issued alongside your refund or replacement confirmation. The reimbursement amount will reflect the actual postage cost up to a maximum of £10, based on the size, weight, and type of item. We recommend using Royal Mail Tracked 24 or an equivalent tracked service and retaining your proof of postage.",
  "Please note that return postage reimbursements cannot be processed through Stripe as they fall outside the original transaction amount. Where postage reimbursement is applicable, we will contact you via WhatsApp, SMS, or email to arrange a separate payment via bank transfer or PayPal, upon agreement.",
];

export const s39 =
  "For all returns across all periods, upon receipt of your item we will acknowledge safe arrival via WhatsApp, SMS, email, or a combination of these. Our qualified technicians will then carry out a full inspection. You will be notified of the outcome, including any refund amount, deduction, replacement decision, or repair update, before any further action is taken. Where a deduction is applied, we will provide a clear written explanation of the reason and percentage before processing.";

// ---------------------------------------------------------------------------
// 4. Statutory 14-Day Cancellation Right
// ---------------------------------------------------------------------------
export const s4Intro =
  "Under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, you have the right to cancel any online order within 14 calendar days of receiving your goods, for any reason, without explanation. This is your statutory 'change of mind' or 'cooling-off' right.";

export const s41 = [
  "Notify us clearly in writing before the 14-day period expires using any contact method in Section 3.1. Your notification must include your order number, the item(s) you wish to cancel, and your contact details. A model cancellation form is provided at the end of this policy for your convenience, though its use is not mandatory.",
  "Once you have notified us, you must return the item within 14 calendar days of your cancellation notification, following all instructions in Section 3.",
];

export const s42 = [
  "The statutory 14-day cancellation right is a change of mind right. As such, the customer is responsible for all return postage costs when exercising this right for change of mind or accidental order reasons.",
  "Where the return is due to a confirmed fault, defect, Dead on Arrival (DOA), or item not as described, Techno Vision will reimburse return postage up to £10 based on the item type, following receipt and inspection. Please see Section 3.8 for the full postage table.",
  "We recommend Royal Mail Tracked 24 or an equivalent tracked service. Please retain your proof of postage.",
];

export const s43Intro =
  "Upon receipt and inspection, refunds are processed within 14 calendar days to your original payment method. The item must be returned in the same condition as at the time of purchase (see Section 3.5). The following framework applies, permitted under Regulation 34(9) of the CCR 2013:";

export const refundDeductionTable: PolicyTableData = {
  headers: ["Return Condition", "Deduction", "Outcome"],
  rows: [
    [
      "Same condition as purchased: no damage or degradation",
      "None",
      "Full refund",
    ],
    [
      "Used beyond reasonable inspection: no physical damage",
      "Reasonable deduction for diminished value",
      "May apply partial refund",
    ],
    [
      "Minor cosmetic damage or degradation caused by customer",
      "20%–50% based on extent and recoverability",
      "Partial refund",
    ],
    [
      "Screen damage or major damage caused by customer",
      "60%–85% based on extent and repair cost for that specific device",
      "Partial refund",
    ],
    [
      "Severe or unrecoverable damage: device unsaleable",
      "Up to 100% deduction",
      "Refund of £0",
    ],
    [
      "Active iCloud, MDM, Google, or any security lock activated by the customer after dispatch",
      "Refund withheld pending lock removal. We will assist and guide you to remove the lock remotely where possible. If the lock cannot be resolved, the device will be returned to you. If the device is not accepted or the lock remains unresolved after 30 days, a 100% deduction will be applied.",
      "Withheld pending resolution. Refund of £0 after 30 days if unresolved.",
    ],
  ],
};

// ---------------------------------------------------------------------------
// 5. Voluntary 30-Day Return Policy
// ---------------------------------------------------------------------------
export const s5Intro = [
  "In addition to your statutory rights, Techno Vision voluntarily extends its return window to 30 calendar days from the date of delivery. This is offered as an additional customer benefit and is not required by law.",
  "Returns requested between day 15 and day 30 are accepted at our discretion and are subject to the conditions in this section and the general return instructions in Section 3.",
];

export const s51 = [
  "For change of mind returns during the voluntary period (days 15–30), the customer is responsible for all return postage costs.",
  "Where the return is due to a confirmed fault, defect, or item not as described within the first 30 days from purchase, Techno Vision will reimburse return postage up to £10 based on the item type, following receipt and inspection. Please see Section 3.8 for the full postage table.",
];

export const s52Intro =
  "The item must be returned in the same condition as at the time of purchase. Items returned in a worse condition due to customer-caused damage or degradation will be subject to deduction or declined as set out in Section 3.5.";

export const conditionAssessmentTable: PolicyTableData = {
  headers: ["Return Condition", "Outcome"],
  rows: [
    [
      "Same condition as purchased: undamaged",
      "Refund, repair or replacement offered as per the return policy",
    ],
    [
      "Minor cosmetic damage caused by customer",
      "Partial refund (20%–50% deduction) or return declined at our discretion",
    ],
    [
      "Screen damage or major damage caused by customer",
      "Partial refund (60%–85% deduction) or return declined at our discretion",
    ],
    ["Severe or unrecoverable damage", "Return declined; no refund issued"],
    [
      "Active account lock or security lock on return",
      "Return declined until lock removed. If unresolvable, no refund issued.",
    ],
  ],
};

export const s53 =
  "Where a return is accepted, the refund or replacement will be processed within 14 calendar days of receipt and inspection. Refunds are issued to the original payment method. You will be notified of the outcome via WhatsApp, SMS, email, or a combination of these.";

// ---------------------------------------------------------------------------
// 6. Six-Month Service Warranty
// ---------------------------------------------------------------------------
export const s6Intro = [
  "All refurbished devices sold by Techno Vision are covered by our 6-month Service Warranty. The warranty period runs for 6 months from the date of purchase and is provided in accordance with the Consumer Rights Act 2015.",
  "After the initial 30-day return period has expired, refunds are no longer available. The warranty remedy is limited to repair or replacement only. Customer-caused damage or degradation that was not present at the time of purchase will affect warranty eligibility as set out in Section 3.5.",
];

export const s61 =
  "For all warranty claims submitted after day 30, the customer is responsible for the full cost of return postage. Techno Vision does not reimburse return postage for warranty claims made during the 6-month warranty period. We recommend Royal Mail Tracked 24 or an equivalent tracked service and retaining proof of postage.";

export const warrantyCovers = [
  "Hardware faults and defects not caused by the customer and not present or disclosed at the time of sale.",
  "Faults arising during normal use of the device within the 6-month warranty period.",
  "Manufacturing defects or pre-existing faults that become apparent during normal operation.",
];

export const warrantyNotCovers = [
  "Physical damage, screen damage, liquid damage, or fire damage caused after delivery.",
  "Accidental damage of any kind caused by the customer.",
  "Damage from misuse, neglect, or improper handling.",
  "Damage caused by unauthorised or third-party repairs not approved by Techno Vision.",
  "Cosmetic wear that does not affect functionality.",
  "Faults from software issues, viruses, jailbreaking, or unauthorised modifications.",
  "Normal wear and tear including battery degradation through everyday use.",
];

export const warrantyRemedy: LeadItem[] = [
  { lead: "First remedy:", text: "Repair of the faulty item." },
  {
    lead: "Second remedy:",
    text: "Replacement with an item of equivalent specification and condition if repair is not possible.",
  },
];

export const burdenOfProofCallout: Callout = {
  title: "Consumer Rights Act 2015: Burden of Proof",
  paragraphs: [
    "Under Section 19 of the Consumer Rights Act 2015, for faults reported within the first 6 months from purchase, the fault is presumed to have been present at the time of delivery unless Techno Vision can demonstrate otherwise.",
    "We may carry out a technical assessment to determine whether the fault is pre-existing or was caused by the customer after delivery. You will be informed of the outcome via WhatsApp, SMS, and/or email.",
  ],
};

export const s65Intro =
  "Contact us before returning any item for a warranty claim. Provide your order number, a description of the fault, and where possible photographs or video evidence. Follow all general return instructions in Section 3.";

export const warrantyMethods = [
  `Email: ${CONTACT.email.value} (primary method)`,
  `WhatsApp: ${CONTACT.whatsapp.value}`,
  `Phone: ${CONTACT.phone.value} (Mon–Fri 10:00am–5:00pm, Sat 10:00am–2:00pm)`,
];

export const accessories = [
  "If an accessory included with your order develops a fault or issue, please contact us before taking any further action. We will assess the situation and advise on the most appropriate resolution.",
  "In many cases, where you are able to provide clear proof of the fault, such as photographs or a video demonstrating the issue, we may be able to resolve the matter without requiring the accessory to be returned. Where appropriate, we will dispatch a replacement accessory directly to you once the fault has been confirmed, without the need to return the original item.",
  "In other cases, particularly where the accessory is of higher value or where physical inspection is necessary to confirm the fault, we may ask you to return the faulty accessory to us. Once received, we will inspect the accessory and proceed with a repair, replacement, or other suitable resolution in accordance with this policy.",
  "Where a replacement or repair is not possible or appropriate, and both parties agree, we may offer a partial refund reflecting the value of the faulty accessory, provided this occurs within 30 days of the date of purchase, in line with our return and refund eligibility period. If a partial refund is not suitable or you do not agree to this option within this period, you retain the right to return the full item for a complete refund, subject to the terms and conditions set out elsewhere in this policy.",
  "After 30 days from the date of purchase, faulty accessories fall outside our refund eligibility period and a refund will not be available. In these cases, we will provide a replacement or repaired accessory in accordance with our 6 month warranty, rather than a refund.",
  "All returns relating to faulty accessories, including return postage and any applicable reimbursement, will be handled in accordance with the general return instructions set out in Section 3 of this policy.",
];

// ---------------------------------------------------------------------------
// 7. Refund Processing
// ---------------------------------------------------------------------------
export const s7Intro = [
  "All refunds are issued to the original payment method used at the time of purchase via our payment processor, Stripe. We are unable to process refunds to a different card, account, or payment method without your explicit written consent.",
  "In exceptional circumstances where the original payment method is no longer available for your main refund, we will contact you via WhatsApp, SMS, or email to discuss and agree an alternative arrangement before any payment is made.",
  "Please note that refunds processed shortly after the original charge may appear as a reversal on your statement rather than a separate credit. In this case the original charge will simply be removed from your statement; this is normal and not an error.",
];

export const s71Intro =
  "Once your return is inspected and your refund approved, we initiate the refund immediately via Stripe. Please allow the following timeframes from the date we initiate the refund:";

export const refundTimeframeTable: PolicyTableData = {
  headers: ["Payment Method", "Expected Timeframe After We Initiate"],
  rows: [
    ["Visa / Mastercard", "5–10 business days to appear on your statement"],
    ["Debit Card", "5–10 business days to appear on your statement"],
    ["Apple Pay", "5–10 business days (processed to the underlying card)"],
    ["Google Pay", "5–10 business days (processed to the underlying card)"],
    [
      "PayPal",
      "3–5 business days to your PayPal account (may vary depending on PayPal settlement settings)",
    ],
  ],
};

export const s71Note =
  "Once initiated, refund timelines are controlled by your bank or card issuer and are outside our control. In some cases banks may take up to 15 business days to post the credit to your account. You will be notified via WhatsApp, SMS, or email as soon as your refund has been initiated on our end.";

export const s72Intro =
  "If you have not received your refund within the timeframes above, please take the following steps before contacting us:";

export const lateRefundSteps = [
  "Check your bank account or payment method statement again; refunds can appear with a different transaction reference.",
  "Contact your bank or card issuer directly; there is often additional processing time before a refund is officially posted.",
  "If you have completed both steps above and still have not received your refund, contact us via WhatsApp or email and we will investigate immediately.",
];

// ---------------------------------------------------------------------------
// 8. General Conditions
// ---------------------------------------------------------------------------
export const s81 = [
  "If your item arrives faulty, not as described, or showing any signs of damage that may have occurred during transit, you must contact us immediately upon delivery, ideally on the same day and no later than within 24 hours of the delivery being made.",
  "Immediate reporting is essential. Transit damage can only be verified at the point of delivery and inspection. The longer you wait to report damage, the more difficult it becomes to establish that the damage occurred during transit rather than after the item was received. Any damage reported after 24 hours of delivery cannot be attributed to transit and will be assessed under our standard return condition policy as set out in Section 3.5. This may result in a reduced refund or no refund depending on the extent of the damage.",
  "We also strongly advise that you or a nominated person is present at the delivery address to receive the order in person and inspect it immediately upon receipt.",
  "Where a fault or transit damage is confirmed and reported to us immediately upon delivery, you are entitled to a full refund, replacement, or repair under the Consumer Rights Act 2015. We will reimburse your return postage up to £10 based on item type upon receipt and inspection of the returned item.",
  "Please note that this immediate reporting requirement applies specifically to transit damage and Dead on Arrival faults. It does not affect your wider statutory rights under the Consumer Rights Act 2015 for faults that develop during normal use within the warranty period.",
];

export const notEligible = [
  "Items with unrecoverable damage caused by the customer with no residual value.",
  "Items returned without prior authorisation or without following our return instructions.",
  "Items returned without the required identification information included in the parcel.",
  "Items with active account locks where the customer has not attempted removal or notified us in advance.",
  "Items returned in a significantly worse condition than purchased where major customer-caused degradation makes recovery impossible.",
];

// ---------------------------------------------------------------------------
// 9. Contact
// ---------------------------------------------------------------------------
export const s9Intro =
  "For all cancellations, returns, refund requests, warranty claims, or general queries, contact our customer service team. Email is our primary and fastest response channel. For order related queries, please include your order number and purchased item details.";

export const returnsContactRows: ContactRow[] = [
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
      "Monday – Friday: 10:00am – 5:00pm | Saturday: 10:00am – 2:00pm | Closed Bank Holidays",
  },
  {
    icon: Globe,
    label: "Website",
    value: CONTACT.website.value,
    href: CONTACT.website.href,
  },
  {
    icon: MapPin,
    label: "Return Address",
    value: CONTACT.address.inline,
  },
];

// ---------------------------------------------------------------------------
// 10. Model Cancellation Form
// ---------------------------------------------------------------------------
export const modelFormIntro =
  "In accordance with Schedule 3 of the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, the following model cancellation form is provided which you can use for return. Its use is not mandatory; any clear written statement of your intention to cancel or return is sufficient.";

export const modelForm = `MODEL CANCELLATION FORM

To: Techno Vision, 123 Example Street, London, England, EC1A 1AA
Email: ${CONTACT.email.value}
WhatsApp / Phone: ${CONTACT.whatsapp.value}

I/We (*) hereby give notice that I/We (*) cancel my/our (*) contract of sale of the following goods:

Item(s) ordered:           _______________________________________________
Order number:              _______________________________________________
Date ordered:              _______________________________________________
Date received:             _______________________________________________
Full name:                 _______________________________________________
Address:                   _______________________________________________
Phone number:              _______________________________________________
Email address:             _______________________________________________
Signature (if by post):    _______________________________________________
Date:                      _______________________________________________

(*) Delete as appropriate.`;

// ---------------------------------------------------------------------------
// 11. Legal Framework
// ---------------------------------------------------------------------------
export const legalIntro =
  "This policy has been prepared in compliance with the following UK legislation:";

export const legalTable: PolicyTableData = {
  headers: ["Legislation", "Relevance"],
  rows: [
    [
      "Consumer Rights Act 2015",
      "Goods must be of satisfactory quality, fit for purpose, and as described. Sets the hierarchy of remedies and the 6-month burden of proof provision.",
    ],
    [
      "Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013",
      "Establishes the 14-day statutory cancellation right and permits deductions for customer-caused damage or diminishment in value on return.",
    ],
    [
      "Consumer Protection from Unfair Trading Regulations 2008",
      "Prohibits misleading commercial practices. Policies must not misrepresent consumers' statutory rights.",
    ],
    [
      "Electronic Commerce (EC Directive) Regulations 2002",
      "Requires clear pre-contract information and a transparent ordering process for online sellers.",
    ],
    [
      "Alternative Dispute Resolution for Consumer Disputes Regulations 2015",
      "Requires online traders to inform consumers of ADR options available for unresolved disputes. Complaints Policy available at localhost:3000/complaints.",
    ],
    [
      "UK GDPR and Data Protection Act 2018",
      "Governs handling of personal data on returned devices and throughout the customer relationship.",
    ],
  ],
};