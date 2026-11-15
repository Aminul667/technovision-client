"use server";

import {
  TCreateOrderNote,
  TIssueRefund,
  TShippingFormValue,
  TUpdateOrderStatus,
  TOrderDetailsInput,
} from "@/schema";
import { orderService } from "@/services/order.service";
import { updateTag } from "next/cache";

export const createOrder = async (shippingData: TShippingFormValue) => {
  const res = await orderService.createOrder(shippingData);
  if (!res?.error) {
    updateTag("cart");
  }
  return res;
};

export const updateOrderStatusForAdmin = async (
  orderId: string,
  payload: TUpdateOrderStatus,
) => {
  const res = await orderService.updateOrderStatusForAdmin(orderId, payload);
  if (!res?.error) {
    updateTag("admin-orders");
    updateTag("admin-order");
    updateTag(`admin-order:${orderId}`);
    updateTag("orders");
    updateTag("order");
    updateTag("admin-payments");
    // Revenue/spending figures change too — refresh both dashboards now.
    updateTag("admin-dashboard-overview");
    updateTag("user-dashboard");
    updateTag("admin-payment");
    updateTag(`admin-payment:${orderId}`);
    updateTag("user-payments");
    updateTag("payment");
  }
  return res;
};

export const updateOrderDetailsForAdmin = async (
  orderId: string,
  payload: TOrderDetailsInput,
) => {
  const res = await orderService.updateOrderDetailsForAdmin(orderId, payload);
  if (!res?.error) {
    updateTag("admin-order");
    updateTag(`admin-order:${orderId}`);
    updateTag("admin-payment");
    updateTag(`admin-payment:${orderId}`);
    updateTag("order");
    updateTag("orders");
  }
  return res;
};

export const issueRefundForAdmin = async (
  orderId: string,
  payload: TIssueRefund,
) => {
  const res = await orderService.issueRefundForAdmin(orderId, payload);
  if (!res?.error) {
    updateTag("admin-orders");
    updateTag("admin-order");
    updateTag(`admin-order:${orderId}`);
    updateTag("orders");
    updateTag("order");
    updateTag("admin-payments");
    // Revenue/spending figures change too — refresh both dashboards now.
    updateTag("admin-dashboard-overview");
    updateTag("user-dashboard");
    updateTag("admin-payment");
    updateTag(`admin-payment:${orderId}`);
    updateTag("user-payments");
    updateTag("payment");
    updateTag("admin-dashboard-overview");
    updateTag("user-dashboard");
  }
  return res;
};

export const createOrderNoteForAdmin = async (
  orderId: string,
  payload: TCreateOrderNote,
) => {
  const res = await orderService.createOrderNoteForAdmin(orderId, payload);
  if (!res?.error) {
    updateTag("admin-order");
    updateTag(`admin-order:${orderId}`);
    updateTag("admin-payment");
    updateTag(`admin-payment:${orderId}`);
  }
  return res;
};