"use server";

import { TUpdateUserStatus } from "@/schema/user.schema";
import { userService } from "@/services/user.service";
import { revalidateTag } from "next/cache";

export const updateCustomerStatusForAdmin = async (
  userId: string,
  payload: TUpdateUserStatus,
) => {
  const res = await userService.updateCustomerStatusForAdmin(userId, payload);
  if (!res?.error) {
    revalidateTag("admin-customers", "default");
    revalidateTag("admin-customer", "default");
    revalidateTag(`admin-customer:${userId}`, "default");
  }
  return res;
};
