export type TCreateOrderResponse = {
  orderId: string;
  orderNumber: string;
  clientSecret: string;
  total: number;
  vatAmount: number;
};

export type TOrderStatus =
  | "PENDING"
  | "PAID"
  | "SHIPPED"
  | "COMPLETED"
  | "CANCELLED"
  | "REFUNDED";

export type TOrderItem = {
  id: string;
  displayId: number;
  productName: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  discount: number;
  finalPrice: number;
  image: string;
  attributes: Record<string, string>;
};

export type TOrder = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  userId: string;
  total: number;
  refundedAmount: number;
  // VAT included in total (prices are VAT-inclusive) — display only.
  vatAmount: number;
  status: TOrderStatus;
  paymentIntentId: string | null;
  stripeSessionId: string | null;
  paidAt: string | null;
  shippedAt: string | null;
  trackingNumber: string | null;
  carrier: string | null;
  trackingLink: string | null;
  deliveryType: string | null;
  shippingStreet: string;
  shippingCity: string;
  shippingCountry: string;
  shippingPostalCode: string;
  contactNumber: string;
  createdAt: string;
  updatedAt: string;
  orderItems: TOrderItem[];
};

export type TOrderItemDetail = TOrderItem & {
  orderId: string;
  variantId: string;
  createdAt: string;
  updatedAt: string;
};

export type TOrderDetail = Omit<TOrder, "orderItems"> & {
  billingStreet: string;
  billingCity: string;
  billingCountry: string;
  billingPostalCode: string;
  billingSameAsShipping: boolean;
  serials: TOrderSerial[] | null;
  // Message from the shop, shown on the order page.
  customerNote: string | null;
  orderItems: TOrderItemDetail[];
};

export type TAdminOrderUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

export type TAdminOrder = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  userId: string;
  total: number;
  refundedAmount: number;
  // VAT included in total (prices are VAT-inclusive) — display only.
  vatAmount: number;
  status: TOrderStatus;
  paymentIntentId: string | null;
  paidAt: string | null;
  shippedAt: string | null;
  trackingNumber: string | null;
  carrier: string | null;
  trackingLink: string | null;
  deliveryType: string | null;
  shippingStreet: string;
  shippingCity: string;
  shippingCountry: string;
  shippingPostalCode: string;
  contactNumber: string;
  billingStreet: string;
  billingCity: string;
  billingCountry: string;
  billingPostalCode: string;
  billingSameAsShipping: boolean;
  createdAt: string;
  updatedAt: string;
  user: TAdminOrderUser;
  _count: { orderItems: number };
};

export type TAdminOrdersMeta = {
  page: number;
  limit: number;
  total: number;
};

export type TAdminOrdersResponse = {
  success: boolean;
  message: string;
  meta: TAdminOrdersMeta;
  data: TAdminOrder[];
};

export type TAdminOrderItemVariant = {
  id: string;
  stock: number;
  isActive: boolean;
  isDeleted: boolean;
  product: {
    id: string;
    slug: string;
    isDeleted: boolean;
  };
};

export type TAdminOrderItem = TOrderItem & {
  orderId: string;
  variantId: string;
  createdAt: string;
  updatedAt: string;
  variant: TAdminOrderItemVariant;
};

export type TAdminOrderNote = {
  id: string;
  orderId: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
};

export type TOrderRefund = {
  id: string;
  amount: number;
  reason: string | null;
  stripeRefundId: string | null;
  authorName: string;
  createdAt: string;
};

export type TIssueRefundResult = {
  refund: TOrderRefund;
  refundedAmount: number;
  remainingAmount: number;
  fullyRefunded: boolean;
  orderStatus: TOrderStatus;
};

// Admin-entered device identifiers, e.g. { key: "IMEI", value: "35…" }.
export type TOrderSerial = { key: string; value: string };

// One entry per status change (admin-only). from = null for "order placed".
export type TStatusHistoryEntry = {
  from: TOrderStatus | null;
  to: TOrderStatus;
  at: string;
  by:
    | { type: "ADMIN" | "CUSTOMER"; id: string; name: string }
    | { type: "SYSTEM"; name: string };
};

export type TAdminOrderDetail = Omit<TAdminOrder, "_count"> & {
  serials: TOrderSerial[] | null;
  // Shown to the customer on their order page.
  customerNote: string | null;
  statusHistory: TStatusHistoryEntry[];
  orderItems: TAdminOrderItem[];
  notes: TAdminOrderNote[];
  refunds: TOrderRefund[];
};

export type TAdminOrderDetailResponse = {
  success: boolean;
  message: string;
  data: TAdminOrderDetail;
};

export type TAdminPaymentUser = {
  name: string;
  email: string;
  image: string | null;
};

export type TAdminPaymentRow = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  total: number;
  refundedAmount: number;
  status: TOrderStatus;
  paymentIntentId: string | null;
  stripeSessionId: string | null;
  paidAt: string | null;
  shippedAt: string | null;
  user: TAdminPaymentUser;
  _count: { orderItems: number };
};

export type TAdminPaymentsMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type TAdminPaymentsResponse = {
  success: boolean;
  message: string;
  meta: TAdminPaymentsMeta;
  data: TAdminPaymentRow[];
};

export type TUserPaymentRow = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  total: number;
  refundedAmount: number;
  status: TOrderStatus;
  paidAt: string | null;
  createdAt: string;
  shippedAt: string | null;
  trackingNumber: string | null;
  carrier: string | null;
  trackingLink: string | null;
  deliveryType: string | null;
  _count: { orderItems: number };
};

export type TUserPaymentStripeMethod = {
  type: string;
  brand: string | null;
  last4: string | null;
  expMonth: number | null;
  expYear: number | null;
};

export type TUserPaymentStripe = {
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  receiptUrl: string | null;
  paymentMethod: TUserPaymentStripeMethod | null;
  refunded: boolean;
  amountRefunded: number;
};

export type TUserPaymentDetailItem = TOrderItemDetail & {
  variant: {
    id: string;
    product: { id: string; slug: string; title: string };
  };
};

export type TUserPaymentDetail = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  userId: string;
  total: number;
  refundedAmount: number;
  // VAT included in total (prices are VAT-inclusive) — display only.
  vatAmount: number;
  status: TOrderStatus;
  paidAt: string | null;
  shippedAt: string | null;
  trackingNumber: string | null;
  carrier: string | null;
  trackingLink: string | null;
  deliveryType: string | null;
  shippingStreet: string;
  shippingCity: string;
  shippingCountry: string;
  shippingPostalCode: string;
  contactNumber: string;
  billingStreet: string;
  billingCity: string;
  billingCountry: string;
  billingPostalCode: string;
  billingSameAsShipping: boolean;
  createdAt: string;
  updatedAt: string;
  orderItems: TUserPaymentDetailItem[];
  stripe: TUserPaymentStripe | null;
  stripeError: string | null;
};

export type TUserPaymentDetailResponse = {
  success: boolean;
  message: string;
  meta: null;
  data: TUserPaymentDetail;
};

export type TUserPaymentsMeta = {
  page: number;
  limit: number;
  total: number;
};

export type TUserPaymentsResponse = {
  success: boolean;
  message: string;
  meta: TUserPaymentsMeta;
  data: TUserPaymentRow[];
};

export type TStripePaymentMethod = {
  type: string;
  brand: string | null;
  last4: string | null;
  expMonth: number | null;
  expYear: number | null;
  country: string | null;
  network: string | null;
};

export type TStripePaymentInfo = {
  paymentIntentId: string;
  chargeId: string | null;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  receiptUrl: string | null;
  paymentMethod: TStripePaymentMethod | null;
  riskLevel: string | null;
  riskScore: number | null;
  refunded: boolean;
  amountRefunded: number;
};

export type TAdminPaymentOrderItemVariant = Omit<
  TAdminOrderItemVariant,
  "product"
> & {
  product: TAdminOrderItemVariant["product"] & { title: string };
};

export type TAdminPaymentOrderItem = Omit<TAdminOrderItem, "variant"> & {
  variant: TAdminPaymentOrderItemVariant;
};

export type TAdminPaymentDetail = Omit<TAdminOrderDetail, "orderItems"> & {
  orderItems: TAdminPaymentOrderItem[];
  stripeSessionId: string | null;
  stripe: TStripePaymentInfo | null;
  stripeError: string | null;
};

export type TAdminPaymentDetailResponse = {
  success: boolean;
  message: string;
  data: TAdminPaymentDetail;
};