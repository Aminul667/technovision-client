import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

type Option<V = unknown, L = unknown> = {
  value: V;
  label: L;
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const toOptions = <
  T,
  V extends keyof T,
  L extends keyof T
>(
  items: T[],
  valueKey: V,
  labelKey: L
): Option<T[V], T[L]>[] => {
  return items.map(item => ({
    value: item[valueKey],
    label: item[labelKey],
  }));
}
