export const Roles = {
  superAdmin: "SUPER_ADMIN",
  admin: "ADMIN",
  user: "USER",
};

/**
 * True for anyone allowed into the admin dashboard. A super admin has every
 * admin permission (plus managing admins), so always use this instead of
 * comparing against Roles.admin directly.
 */
export const isAdminRole = (role?: string | null) =>
  role === Roles.admin || role === Roles.superAdmin;

/** Super admins can invite admins and ban/suspend them. */
export const isSuperAdmin = (role?: string | null) =>
  role === Roles.superAdmin;

/** Display label, e.g. "SUPER_ADMIN" -> "Super Admin". */
export const formatRole = (role: string) =>
  role
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
