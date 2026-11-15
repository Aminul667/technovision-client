import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import type { ContactRow } from "@/constants/contact";
import { CONTACT } from "@/constants/contact";

export type PolicyTableData = { headers: string[]; rows: string[][] };
export type LeadItem = { lead: string; text: string };

// Free delivery hero band
export const freeDeliveryTitle = "Free UK Delivery on Every Order";

export const freeDelivery = [
  "Techno Vision offers free delivery on all orders within the United Kingdom. There is no minimum order value and no delivery charge at checkout; what you see is what you pay.",
  "Every order is dispatched promptly and fully tracked from our facility to your door. You will receive your order confirmation and tracking details as soon as your order has been dispatched.",
];

// 1. Overview
export const overview = [
  "At Techno Vision, we aim to get your order to you as quickly and safely as possible. We process and dispatch all orders from our facility in London and deliver to all addresses throughout the United Kingdom, including England, Wales, Scotland, and Northern Ireland.",
  "Every product listed on our website clearly states the applicable delivery timeframe for that specific item. Delivery options vary by product and are displayed on each individual product listing at the time of purchase. Please check the product listing for the delivery timeframe before placing your order.",
  "Please note that while we deliver to all UK addresses, certain remote or geographically non-standard areas (such as the Scottish Highlands, Scottish Islands, Northern Ireland (BT postcodes), the Isle of Wight, and other rural or isolated locations) may experience slightly longer delivery timeframes than our standard estimates. This is due to courier routing in these areas and is outside our direct control. For full details on delivery coverage please see Section 5.",
];

// 2. Delivery Options & Timeframes
export const deliveryOptionsIntro =
  "We offer three delivery timeframe options, which are assigned to each product based on its nature, size, and availability. The applicable delivery option for each item is clearly displayed on the product listing page before you purchase.";

export const deliveryOptionsTable: PolicyTableData = {
  headers: ["Delivery Option", "Estimated Delivery", "Details"],
  rows: [
    [
      "Next Day Delivery",
      "Next working day",
      "Order before 2:00 PM: dispatched same working day, delivered next working day. Order after 2:00 PM: dispatched next working day, delivered the day after. Working days are Monday to Friday only.",
    ],
    [
      "2 Working Days",
      "Within 2 working days",
      "Dispatched promptly and delivered within 2 working days of your order being placed. Applicable to selected items as displayed on the product listing.",
    ],
    [
      "3–5 Working Days",
      "Within 3–5 working days",
      "Applies to specialist, high-value, or items requiring additional processing time. Estimated timeframe clearly displayed on the individual product listing.",
    ],
  ],
};

export const cutoffTitle = "Important: Order Cut-Off Time";

export const cutoffIntro =
  "Our daily order cut-off time is 2:00 PM on working days (Monday to Friday, excluding Bank Holidays).";

export const cutoffBullets = [
  "Orders placed before 2:00 PM are dispatched the same working day.",
  "Orders placed after 2:00 PM are dispatched the next working day.",
  "Orders placed on weekends or Bank Holidays will be processed and dispatched on the next available working day.",
];

// 3. Dispatch & Courier Services
export const dispatchHow =
  "All orders are carefully packed at our London facility before dispatch. We take care to ensure every item is securely packaged to protect it during transit. Once your order has been dispatched, you will receive a dispatch confirmation and tracking information via email, WhatsApp, SMS, or a combination of these, using the contact details provided at the time of purchase.";

export const couriersIntro = [
  "Techno Vision uses Royal Mail and DHL as our primary courier partners. Both services offer fully tracked delivery, ensuring your order can be monitored from dispatch to delivery.",
  "We reserve the right to choose which courier service we use for each individual order at our sole discretion, based on the nature of the item, delivery timeframe, and operational requirements. The courier used for your order may vary and is not fixed to a specific service. We may change our courier partners at any time without prior notice, provided that the delivery timeframe displayed on your product listing at the time of purchase is met.",
];

export const couriersTable: PolicyTableData = {
  headers: ["Courier", "Service Details"],
  rows: [
    [
      "Royal Mail",
      "Fully tracked delivery service. Suitable for a wide range of item sizes and weights. Tracking available at www.royalmail.com/track-your-item",
    ],
    [
      "DHL",
      "Fully tracked express delivery service. Used for larger, higher-value, or time-sensitive items. Tracking available at www.dhl.com/gb-en/home/tracking",
    ],
  ],
};

export const preferredCourier =
  "Techno Vision does not accept requests to use a specific courier or delivery service chosen by the customer. We are unable to accommodate customer-preferred courier services for any order. Our courier selection is made entirely at our sole discretion to ensure the safe and timely delivery of your order.";

// 4. Order Confirmation & Tracking
export const orderConfirmation = [
  "Once your order has been successfully placed and payment confirmed, you will receive an order confirmation via email or WhatsApp, or a combination of both. This confirmation will include your order details and the item purchased details.",
  "Please ensure that the contact details and delivery address you provide at checkout are accurate and complete. Techno Vision cannot accept responsibility for failed or delayed deliveries caused by incorrect or incomplete address information provided at the time of purchase.",
];

export const changeAddressIntro =
  "If you need to change your delivery address after placing an order, please contact us immediately via WhatsApp, phone, or email. If your order has not yet been dispatched, we will do our best to update the address before it leaves our facility.";

export const changeAddressLead =
  "Once your order has been dispatched, we are unable to change or redirect the delivery address on our end. In this case, the following options are available to you:";

export const changeAddressOptions: LeadItem[] = [
  {
    lead: "Accept the delivery at the original address:",
    text: "This is the simplest option. If you are unable to be present, the courier will follow their standard failed delivery process and either attempt redelivery or hold the parcel for collection, as set out in Section 6.",
  },
  {
    lead: "Request return to sender:",
    text: "In some cases, it may be possible to request that the courier returns the parcel to us before delivery is attempted or completed. However, this option is not always available and depends entirely on the courier and the stage of the delivery process at the time of the request. We cannot guarantee this will be possible.",
  },
  {
    lead: "Rebook or redirect delivery directly with the courier:",
    text: "Using your tracking reference number, you may be able to rebook or redirect your delivery directly through the courier's website or app. This option is available with some courier services and we encourage you to check this as soon as possible.",
  },
];

export const changeAddressOutro =
  "In all cases, please contact us first before taking any action so that we are fully aware of the situation and can assist and guide you wherever possible. We will note and track the matter from the point you inform us. Moreover, if we become aware of any issue with your delivery before you do, we will promptly inform you via WhatsApp, SMS, or email and begin tracking the matter on your behalf without delay.";

export const trackingIntro =
  "Once your order has been dispatched, you will receive a dispatch confirmation and your tracking reference number via email, WhatsApp, SMS, or a combination of these. You can use your tracking reference to monitor the progress of your delivery directly through the courier's website or app.";

export const trackingLinks = [
  "Royal Mail tracking: www.royalmail.com/track-your-item",
  "DHL tracking: www.dhl.com/gb-en/home/tracking",
];

export const trackingOutro =
  "If you have not received your dispatch confirmation or tracking information on time, please contact us via WhatsApp or email and we will investigate immediately.";

// 5. Delivery Coverage
export const coverageIntro = [
  "Techno Vision delivers to all addresses within the United Kingdom. We do not offer international shipping or delivery to addresses outside of the UK.",
  "We deliver to all standard UK addresses as part of our free delivery service, including England, Wales, Scotland, and Northern Ireland. However, please be aware that certain remote or geographically non-standard areas may experience longer delivery timeframes than our standard estimates. These areas may include but are not limited to:",
];

export const coverageAreas = [
  "Remote areas of Scotland including the Scottish Highlands and Scottish Islands",
  "Northern Ireland (BT postcodes, BT1 to BT99)",
  "Isle of Wight (PO30–PO41)",
  "Certain rural or isolated postcodes across England and Wales",
];

export const coverageOutro =
  "Deliveries to these areas are fully covered under our free delivery service and will be dispatched in the same way as all other orders. The delivery timeframe may simply take longer than standard due to courier routing in these areas. Where possible, we will notify you if we anticipate a delay beyond the standard timeframe displayed on your product listing.";

export const collectionTitle = "Collection Service";

export const collectionNote =
  "Please note that Techno Vision does not offer a collection service. All orders are dispatched and delivered via our courier partners. We do not operate a walk-in store or collection point and customers are not able to collect orders in person from our facility.";

export const coverageContact =
  "If you have any concerns about delivery to your specific address or postcode, please feel free to contact us before placing your order and we will be happy to advise.";

// 6. Failed & Missed Deliveries
export const failedIntro =
  "If our courier is unable to deliver your order because no one is available at the delivery address, the following process applies depending on the courier used for your order.";

export const royalMailBullets = [
  "Usually, Royal Mail will leave a 'Something for You' card at your address with your tracking reference and instructions on next steps.",
  "Royal Mail will automatically attempt redelivery on the next working day.",
  "If the second attempt also fails, the item will be held at your local Royal Mail Customer Service Point or Post Office for up to 18 days.",
  "You can arrange a free redelivery to your address or an alternative address, or collect in person from your local branch with valid ID.",
  "If the item is not collected and no redelivery is arranged within the retention period, Royal Mail will return the item to us.",
];

export const dhlBullets = [
  "DHL will leave a notification card at your address or send you an SMS or email notification with your tracking reference.",
  "DHL may make up to two delivery attempts. After the second failed attempt, the parcel may be held at a local DHL Service Point for collection.",
  "You may be able to rebook your delivery or redirect it to a DHL Service Point directly using your tracking number via the DHL website or app.",
  "If the parcel is not collected and no redelivery is arranged within the retention period, DHL will return the item to us.",
];

export const parcelReturnedIntro =
  "If your parcel is returned to us by our courier following failed or missed delivery attempts, we will contact you promptly via WhatsApp, SMS, or email to discuss your options:";

export const parcelReturnedOptions: LeadItem[] = [
  {
    lead: "Option 1 (Redelivery):",
    text: "We will arrange redelivery of your order where possible. Please note that additional delivery charges may apply for orders that need to be re-dispatched.",
  },
  {
    lead: "Option 2 (Refund):",
    text: "If you no longer wish to receive the order, we will process a refund to your original payment method in accordance with our Returns, Refunds & Cancellation Policy.",
  },
];

export const parcelReturnedDeduction =
  "Please note that where a parcel is returned to us by the courier following failed delivery attempts, Techno Vision reserves the right to deduct the original outbound delivery cost from your refund. This situation arises where the customer was not present at the delivery address to accept the parcel and did not make arrangements to rebook or collect it within the courier's retention period, resulting in the parcel being returned to us. The outbound delivery cost is paid by us to the courier at the point of dispatch and is non-recoverable once the order has been sent. A deduction will not always apply; it is made at our discretion and only where the outbound delivery cost is significant. Any deduction made will be clearly communicated to you in writing before your refund is processed, in accordance with the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013.";

export const parcelReturnedRebook =
  "If you are able to arrange redelivery or collection directly with the courier using your tracking number before the parcel is returned to us, we encourage you to do so. Please contact us if you need assistance.";

export const parcelReturnedRef =
  "For full details on returns and refunds relating to failed deliveries, please refer to our Returns, Refunds & Cancellation Policy at localhost:3000/returns.";

// 7. Delivery Delays
export const delaysIntro =
  "Techno Vision will always endeavour to meet the delivery timeframe displayed on your product listing at the time of purchase. However, on rare occasions, delays may occur due to circumstances outside our control.";

export const delayCircumstances = [
  "Courier delays due to high volumes, adverse weather, or operational disruptions.",
  "Delays caused by incorrect or incomplete delivery address information provided by the customer.",
  "Failed delivery attempts where the customer was not available to receive the parcel.",
  "Delays caused by public holidays or Bank Holidays affecting courier operations.",
  "Exceptional circumstances such as national emergencies, strikes, or infrastructure disruptions.",
];

export const delayActions = [
  "If we become aware of a delay affecting your order, we will notify you as soon as possible via WhatsApp, SMS, or email and will do our best to investigate the situation with our courier on your behalf.",
  "If you have not received your order within the delivery timeframe displayed on your product listing, please contact us immediately via WhatsApp, phone, or email. We encourage you to let us know as soon as the expected delivery date has passed so that we can log the matter, begin tracking your order with the courier, and keep a full record of the situation from the outset. The sooner you contact us, the sooner we can begin investigating on your behalf.",
  "Please be aware that courier companies have a mandatory waiting period before a parcel can be officially declared as delayed or lost and a formal claim can be raised. As a result, in cases of significant delay we may need to allow a period of up to 10 working days after the expected delivery date to pass before we are able to officially raise a claim with the courier or issue a replacement or refund.",
  "We understand this can be frustrating and we will keep you fully informed throughout the process via WhatsApp, SMS, or email. Once the 10 working day period has passed and a claim has been raised, we will resolve your case as quickly as possible, either by arranging a replacement dispatch or issuing a full refund to your original payment method.",
];

// 8. Items Damaged in Transit
export const transitDamage = [
  "If your item arrives showing signs of damage that may have occurred during transit, please contact us immediately upon delivery, ideally on the same day and no later than 24 hours after the delivery is made.",
  "Immediate reporting is essential. Transit damage can only be verified at the point of delivery and inspection. Any damage reported after 24 hours cannot be attributed to transit and will be assessed under our standard return condition policy.",
  "For full details on how we handle transit damage, Dead on Arrival (DOA) items, and your rights in these situations, please refer to Section 8.1 of our Returns, Refunds & Cancellation Policy at localhost:3000/returns.",
];

// 9. Contact
export const contactIntro =
  "For all delivery queries, tracking assistance, or questions about your order, please contact us using the details below. Email is our primary and fastest response channel.";

export const shippingContactRows: ContactRow[] = [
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
    label: "Address",
    value: CONTACT.address.inline,
  },
];

// 10. FAQ intro
export const faqIntro =
  "The questions below cover the most common queries about our shipping and delivery process. Refer to the relevant section above for full details.";