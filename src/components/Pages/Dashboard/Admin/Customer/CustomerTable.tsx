"use client";

import { adminTable } from "@/components/Shared/UI/adminTable";
import RowsPerPageSelect from "@/components/Shared/UI/RowsPerPageSelect";
import PaginationControl from "@/components/Shared/UI/PaginationControl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useDebounce from "@/hooks/useDebounce";
import { TAdminCustomerRow, TUserStatus } from "@/types/user.type";
import {
  BadgeCheck,
  Calendar,
  Mail,
  Pencil,
  Phone,
  Search,
  ShoppingBag,
  Users,
} from "lucide-react";
import Link from "next/link";
import UpdateCustomerStatusDialog from "./UpdateCustomerStatusDialog";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// This table only ever lists customers (role USER) — the page requests them
// that way. Admins and the super admin are managed on the Team page.

const STATUS_OPTIONS: { value: TUserStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All Statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "SUSPENDED", label: "Suspended" },
  { value: "BANNED", label: "Banned" },
];

const VERIFIED_OPTIONS: { value: string; label: string }[] = [
  { value: "ALL", label: "All Verification" },
  { value: "true", label: "Verified" },
  { value: "false", label: "Unverified" },
];

const STATUS_STYLES: Record<TUserStatus, string> = {
  ACTIVE: "bg-success/10 text-success ring-1 ring-success/20",
  SUSPENDED: "bg-warning/10 text-warning ring-1 ring-warning/20",
  BANNED: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
};

const STATUS_DOT: Record<TUserStatus, string> = {
  ACTIVE: "bg-success",
  SUSPENDED: "bg-warning",
  BANNED: "bg-destructive",
};

interface CustomerTableProps {
  customers: TAdminCustomerRow[];
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const ROUTE = "/admin-dashboard/customers";

const CustomerTable = ({
  customers,
  currentPage,
  totalPages,
  total,
  limit,
}: CustomerTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("searchTerm") || "",
  );
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const hasTyped = useRef(false);

  const [status, setStatus] = useState<string>(
    searchParams.get("status") || "ALL",
  );
  const [verified, setVerified] = useState<string>(
    searchParams.get("emailVerified") || "ALL",
  );

  useEffect(() => {
    if (!hasTyped.current) return;
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedSearchTerm) params.set("searchTerm", debouncedSearchTerm);
    else params.delete("searchTerm");
    params.delete("page");
    router.push(`${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);

  const startIndex = (currentPage - 1) * limit;

  const updateParam = (key: string, value: string, setter: (v: string) => void) => {
    setter(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL") params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <>
      <div className={adminTable.card}>
        <div className={adminTable.toolbar}>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className={adminTable.searchIcon} />
              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={searchTerm}
                onChange={(e) => {
                  hasTyped.current = true;
                  setSearchTerm(e.target.value);
                }}
                className={adminTable.searchInput}
              />
            </div>

            <Select
              value={status}
              onValueChange={(v) => updateParam("status", v, setStatus)}
            >
              <SelectTrigger className="w-full data-[size=default]:h-11 md:w-44">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={verified}
              onValueChange={(v) =>
                updateParam("emailVerified", v, setVerified)
              }
            >
              <SelectTrigger className="w-full data-[size=default]:h-11 md:w-48">
                <SelectValue placeholder="Email Verified" />
              </SelectTrigger>
              <SelectContent>
                {VERIFIED_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4 space-y-3">
          {customers.length > 0 ? (
            customers.map((c, index) => (
              <CustomerCard
                key={c.id}
                customer={c}
                index={index}
                startIndex={startIndex}
              />
            ))
          ) : (
            <EmptyInline />
          )}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={adminTable.headRow}>
                <th className={`${adminTable.th} w-12`}>
                  #
                </th>
                <th className={`${adminTable.th}`}>
                  Customer
                </th>
                <th className={`${adminTable.th}`}>
                  Contact
                </th>
                <th className={`${adminTable.th}`}>
                  Status
                </th>
                <th className={`${adminTable.th} text-right`}>
                  Orders
                </th>
                <th className={`${adminTable.th}`}>
                  Joined
                </th>
                <th className={`${adminTable.th} text-right w-20`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? (
                customers.map((c, index) => (
                  <tr
                    key={c.id}
                    className={`${adminTable.row} group`}
                  >
                    <td className={adminTable.tdMuted}>
                      {startIndex + index + 1}
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex items-center gap-3">
                        {c.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.image}
                            alt={c.name}
                            className="w-9 h-9 rounded-full object-cover border border-border"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white text-sm font-semibold">
                            {c.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            href={`/admin-dashboard/customers/${c.id}`}
                            className="text-sm font-medium text-foreground hover:text-primary hover:underline truncate max-w-[200px] flex items-center gap-1"
                          >
                            {c.name}
                            {c.emailVerified && (
                              <BadgeCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                            )}
                          </Link>
                          <p className="text-xs text-muted-foreground font-mono break-all">
                            {c.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-1.5 text-foreground">
                          <Mail className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                          <span className="truncate max-w-[180px]">
                            {c.email}
                          </span>
                        </div>
                        {c.phone && (
                          <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                            <Phone className="w-3 h-3 text-muted-foreground shrink-0" />
                            {c.phone}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[c.status]}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[c.status]}`}
                        />
                        {c.status.charAt(0) + c.status.slice(1).toLowerCase()}
                      </span>
                    </td>
                    <td className={`${adminTable.td} text-right`}>
                      <span className="inline-flex items-center justify-end gap-1.5 text-sm font-semibold text-foreground">
                        <ShoppingBag className="w-3.5 h-3.5 text-muted-foreground" />
                        {c._count.orders}
                      </span>
                    </td>
                    <td className={adminTable.td}>
                      <div className="text-sm text-foreground flex items-start gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        <p className="text-foreground">
                          {formatDate(c.createdAt)}
                        </p>
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex items-center justify-end gap-1">
                        <UpdateCustomerStatusDialog
                          userId={c.id}
                          currentStatus={c.status}
                          customerName={c.name}
                          trigger={
                            <button
                              type="button"
                              title="Update status"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                          }
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <EmptyInline />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {customers.length > 0 && (
          <div className={adminTable.footer}>
            <RowsPerPageSelect limit={limit} />
            <div className="[&>div]:pt-0 [&>div]:gap-2">
              <PaginationControl
                currentPage={currentPage}
                totalPages={totalPages}
                total={total}
                limit={limit}
              />
            </div>
          </div>
        )}
      </div>

      {customers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <Users className="h-7 w-7 text-primary" />
          </div>
          <p className="text-center text-foreground font-medium">
            No customers to display
          </p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Try adjusting your filters or come back later
          </p>
        </div>
      )}
    </>
  );
};

const CustomerCard = ({
  customer,
  index,
  startIndex,
}: {
  customer: TAdminCustomerRow;
  index: number;
  startIndex: number;
}) => (
  <div className="bg-card border border-border rounded-lg p-4 space-y-3">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        {customer.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={customer.image}
            alt={customer.name}
            className="w-10 h-10 rounded-full object-cover border border-border"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white text-sm font-semibold">
            {customer.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-medium">
            #{startIndex + index + 1}
          </p>
          <Link
            href={`/admin-dashboard/customers/${customer.id}`}
            className="text-sm font-semibold text-foreground hover:text-primary hover:underline flex items-center gap-1"
          >
            {customer.name}
            {customer.emailVerified && (
              <BadgeCheck className="w-3.5 h-3.5 text-primary" />
            )}
          </Link>
        </div>
      </div>
      <span
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[customer.status]}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[customer.status]}`}
        />
        {customer.status.charAt(0) + customer.status.slice(1).toLowerCase()}
      </span>
    </div>

    <div className="space-y-1 text-sm">
      <div className="flex items-center gap-2 text-foreground">
        <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
        <span className="truncate">{customer.email}</span>
      </div>
      {customer.phone && (
        <div className="flex items-center gap-2 text-muted-foreground text-xs">
          <Phone className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          {customer.phone}
        </div>
      )}
    </div>

    <div className="flex items-center justify-end text-sm pt-2 border-t border-border">
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <ShoppingBag className="w-3.5 h-3.5 text-muted-foreground" />
        {customer._count.orders} order
        {customer._count.orders === 1 ? "" : "s"}
      </span>
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-border">
      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
        Joined {formatDate(customer.createdAt)}
      </div>
      <div className="flex items-center gap-1">
        <UpdateCustomerStatusDialog
          userId={customer.id}
          currentStatus={customer.status}
          customerName={customer.name}
          trigger={
            <button
              type="button"
              title="Update status"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              Status
            </button>
          }
        />
      </div>
    </div>
  </div>
);

const EmptyInline = () => (
  <div className="flex flex-col items-center justify-center py-8">
    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
      <Users className="w-8 h-8 text-muted-foreground" />
    </div>
    <p className="text-foreground font-medium mb-1">No customers found</p>
    <p className="text-muted-foreground text-sm">Try adjusting your filters</p>
  </div>
);

export default CustomerTable;