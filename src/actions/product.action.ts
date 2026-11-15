"use server";

import { TProduct } from "@/schema";
import { productService } from "@/services/product.service";
import { revalidateTag } from "next/cache";

export const createProduct = async (data: TProduct) => {
  const res = await productService.createProduct(data);
  if (!res?.error) {
    revalidateTag("products", "default");
  }
  return res;
};

export const updateProduct = async (productId: string, data: TProduct) => {
  const res = await productService.updateProduct(productId, data);
  if (!res?.error) {
    revalidateTag("products", "default");
    revalidateTag("product", "default");
  }
  return res;
};

export const softDeleteProduct = async (productId: string) => {
  const res = await productService.softDeleteProduct(productId);
  if (!res?.error) {
    revalidateTag("products", "default");
  }
  return res;
};

export const deleteProduct = async (productId: string) => {
  const res = await productService.deleteProduct(productId);
  if (!res?.error) {
    revalidateTag("products", "default");
  }
  return res;
};

export const toggleProductStatus = async (productId: string) => {
  const res = await productService.toggleProductStatus(productId);
  if (!res?.error) {
    revalidateTag("products", "default");
    revalidateTag("product", "default");
  }
  return res;
};

export const toggleNewArrival = async (productId: string) => {
  const res = await productService.toggleNewArrival(productId);
  if (!res?.error) {
    revalidateTag("products", "default");
    revalidateTag("product", "default");
  }
  return res;
};

export const toggleBestSelling = async (productId: string) => {
  const res = await productService.toggleBestSelling(productId);
  if (!res?.error) {
    revalidateTag("products", "default");
    revalidateTag("product", "default");
  }
  return res;
};
