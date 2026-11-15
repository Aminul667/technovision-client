"use server";

import { TCategory } from "@/schema";
import { categoryService } from "@/services/category.service";
import { revalidatePath } from "next/cache";
import { revalidateTag } from "next/cache";

export const editCategory = async (categoryId: string, data: TCategory) => {
  const res = await categoryService.updateCategory(categoryId, data);
  if (!res?.error) {
    revalidateTag("categories", "default");
    revalidatePath("/");
  }
  return res;
};

export const createCategory = async (data: TCategory) => {
  const res = await categoryService.createCategory(data);
  if (!res?.error) {
    revalidateTag("categories", "default");
    revalidatePath("/");
  }
  return res;
};

export const reorderCategories = async (orderedIds: string[]) => {
  const res = await categoryService.reorderCategories(orderedIds);
  if (!res?.error) {
    revalidateTag("categories", "default");
    revalidatePath("/");
  }
  return res;
};

export const deleteCategory = async (categoryId: string) => {
  const res = await categoryService.deleteCategory(categoryId);

  // Revalidate ONLY if delete succeeded

  if (!res?.error) {
    revalidateTag("categories", "default");
    revalidatePath("/");
  }


  return res;
};