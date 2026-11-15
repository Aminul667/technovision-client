import { TOrderStatus } from "./order.type";

// Statuses returned by the dashboard overview aggregations (PENDING is excluded).
export type TDashboardOrderStatus = Exclude<TOrderStatus, "PENDING">;

export type TDashboardRevenue = {
  today: number;
  yesterday: number;
  last7Days: number;
  last30Days: number;
  allTime: number;
  refundedLast30Days: number;
  todayChangePct: number;
};

export type TDashboardOrders = {
  todayCount: number;
  last7DaysCount: number;
  last30DaysCount: number;
  byStatus: Record<TDashboardOrderStatus, number>;
  pendingFulfillmentCount: number;
  averageOrderValue30d: number;
};

export type TDashboardCustomers = {
  total: number;
  newToday: number;
  newLast7Days: number;
  newLast30Days: number;
};

export type TDashboardInventory = {
  totalProducts: number;
  totalActiveProducts: number;
  totalVariants: number;
  lowStockCount: number;
  outOfStockCount: number;
  lowStockThreshold: number;
};

export type TDashboardReviews = {
  total: number;
  averageRating: number;
  last7DaysCount: number;
};

export type TDashboardOffers = {
  activeCount: number;
};

export type TDashboardNotification = {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  metadata: Record<string, unknown>;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TDashboardNotifications = {
  unreadCount: number;
  recent: TDashboardNotification[];
};

export type TDashboardSalesTrendPoint = {
  date: string;
  revenue: number;
  orders: number;
};

export type TDashboardRecentOrder = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  status: TOrderStatus;
  total: number;
  createdAt: string;
  itemCount: number;
  user: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  };
};

export type TDashboardTopProduct = {
  variantId: string;
  productId: string;
  sku: string;
  productTitle: string;
  productSlug: string;
  image: string | null;
  unitsSold: number;
  revenue: number;
};

export type TDashboardLowStockItem = {
  variantId: string;
  productId: string;
  sku: string;
  stock: number;
  productTitle: string;
  productSlug: string;
  image: string | null;
};

export type TDashboardRange = {
  from: string;
  to: string;
  revenue: number;
  ordersCount: number;
  averageOrderValue: number;
  newCustomers: number;
  ratingsCount: number;
  ordersByStatus: Record<TDashboardOrderStatus, number>;
  salesTrend: TDashboardSalesTrendPoint[];
  topProducts: TDashboardTopProduct[];
};

export type TDashboardOverview = {
  range: TDashboardRange | null;
  revenue: TDashboardRevenue;
  orders: TDashboardOrders;
  customers: TDashboardCustomers;
  inventory: TDashboardInventory;
  reviews: TDashboardReviews;
  offers: TDashboardOffers;
  notifications: TDashboardNotifications;
  salesTrend: TDashboardSalesTrendPoint[];
  recentOrders: TDashboardRecentOrder[];
  topProducts: TDashboardTopProduct[];
  lowStockItems: TDashboardLowStockItem[];
};

export type TDashboardOverviewResponse = {
  success: boolean;
  message: string;
  meta: null;
  data: TDashboardOverview;
};

export type TUserDashboardStats = {
  totalOrders: number;
  ordersInProgress: number;
  totalSpent: number;
  wishlistCount: number;
  cartItemCount: number;
  unreadNotifications: number;
};

export type TUserDashboardRecentOrder = {
  id: string;
  displayId: number;
  // Customer-facing order number, e.g. "TV261111N21" — show this, not displayId.
  orderNumber: string;
  status: TOrderStatus;
  total: number;
  itemCount: number;
  createdAt: string;
  paidAt: string | null;
  shippedAt: string | null;
  trackingNumber: string | null;
  carrier: string | null;
  trackingLink: string | null;
  deliveryType: string | null;
};

export type TUserDashboard = {
  stats: TUserDashboardStats;
  notifications: TDashboardNotifications;
  recentOrders: TUserDashboardRecentOrder[];
};

export type TUserDashboardResponse = {
  success: boolean;
  message: string;
  meta: null;
  data: TUserDashboard;
};