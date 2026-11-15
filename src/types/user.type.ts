// Roles never change in the app: admins join by invitation, and the super
// admin is created by the server's seed:super-admin script.
export type TUserRole = "USER" | "ADMIN" | "SUPER_ADMIN";

export type TUserStatus = "ACTIVE" | "SUSPENDED" | "BANNED";

export type TUser = {
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string;
  createdAt: string;
  updatedAt: string;
  role: TUserRole;
  phone?: string;
  status: string;
  id: string;
};

export type TAdminCustomerRow = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  phone: string | null;
  role: TUserRole;
  status: TUserStatus;
  createdAt: string;
  updatedAt: string;
  _count: { orders: number };
};

export type TAdminCustomersMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type TAdminCustomersResponse = {
  success: boolean;
  message: string;
  meta: TAdminCustomersMeta;
  data: TAdminCustomerRow[];
};

export type TAdminCustomerRecentOrder = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  status:
    | "PENDING"
    | "PAID"
    | "SHIPPED"
    | "COMPLETED"
    | "CANCELLED"
    | "REFUNDED";
  total: number;
  createdAt: string;
  paidAt: string | null;
  _count: { orderItems: number };
};

export type TAdminCustomerSummary = {
  lifetimeRevenue: number;
  paidOrderCount: number;
  totalOrderCount: number;
};

export type TAdminCustomerDetail = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  phone: string | null;
  role: TUserRole;
  status: TUserStatus;
  createdAt: string;
  updatedAt: string;
  _count: { orders: number; ratings: number };
  summary: TAdminCustomerSummary;
  recentOrders: TAdminCustomerRecentOrder[];
};

export type TAdminCustomerDetailResponse = {
  success: boolean;
  message: string;
  data: TAdminCustomerDetail;
};

export type TAdminCustomerOrderHistoryItem = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  userId: string;
  status: TAdminCustomerRecentOrder["status"];
  total: number;
  paymentIntentId: string | null;
  shippingStreet: string;
  shippingCity: string;
  shippingCountry: string;
  shippingPostalCode: string;
  contactNumber: string | null;
  billingSameAsShipping: boolean;
  paidAt: string | null;
  shippedAt: string | null;
  createdAt: string;
  updatedAt: string;
  _count: { orderItems: number };
};

export type TAdminCustomerOrderHistoryResponse = {
  success: boolean;
  message: string;
  meta: TAdminCustomersMeta;
  data: TAdminCustomerOrderHistoryItem[];
};
