"use client";

import {
  fetchNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/actions/notification.action";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import {
  formatNotificationTime,
  getNotificationHref,
  getNotificationMeta,
  type TNotificationScope,
} from "@/lib/notifications";
import { cn } from "@/lib/utils";
import type { TDashboardNotification } from "@/types/dashboard.type";
import { AlertCircle, Bell, BellOff, CheckCheck, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { toast } from "sonner";

const PAGE_SIZE = 15;

type Filter = { unread: boolean; read: boolean };
type Status = "idle" | "loading" | "loadingMore" | "error";

// Both ticked = everything; one ticked = just that kind.
const isReadParam = (f: Filter) =>
  f.unread && f.read ? undefined : f.read ? true : false;

type Props = {
  scope: TNotificationScope;
  /** Unread count from the server, so the badge is right before opening. */
  initialUnread: number;
};

/**
 * Header bell: unread badge + a popover listing the signed-in user's
 * notifications, filterable by Unread / Read, with "Mark all read" and
 * "Load more". Clicking a notification marks it read and opens what it's about.
 */
const NotificationBell = ({ scope, initialUnread }: Props) => {
  const router = useRouter();
  const ids = { unread: useId(), read: useId() };

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>({ unread: true, read: true });
  const [items, setItems] = useState<TDashboardNotification[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [unreadCount, setUnreadCount] = useState(initialUnread);
  const [markingAll, setMarkingAll] = useState(false);

  // Keep the badge in step when the server sends a fresh count (navigation).
  const [lastInitial, setLastInitial] = useState(initialUnread);
  if (initialUnread !== lastInitial) {
    setLastInitial(initialUnread);
    setUnreadCount(initialUnread);
  }

  const load = async (f: Filter, nextPage = 1) => {
    setStatus(nextPage === 1 ? "loading" : "loadingMore");
    const res = await fetchNotifications({
      page: nextPage,
      limit: PAGE_SIZE,
      isRead: isReadParam(f),
    });
    if (res.error || !res.data) {
      setStatus("error");
      return;
    }
    const { notifications, unreadCount: unread, meta } = res.data;
    setItems((prev) => (nextPage === 1 ? notifications : [...prev, ...notifications]));
    setTotal(meta.total);
    setPage(nextPage);
    setUnreadCount(unread);
    setStatus("idle");
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) void load(filter);
  };

  const toggleFilter = (key: keyof Filter, checked: boolean) => {
    const next = { ...filter, [key]: checked };
    if (!next.unread && !next.read) return; // keep at least one ticked
    setFilter(next);
    void load(next);
  };

  const markOneRead = (n: TDashboardNotification) => {
    if (n.isRead) return;
    // Optimistic: unread-only view drops it, otherwise it just turns read.
    setItems((prev) =>
      !filter.read
        ? prev.filter((x) => x.id !== n.id)
        : prev.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)),
    );
    if (!filter.read) setTotal((t) => Math.max(0, t - 1));
    setUnreadCount((c) => Math.max(0, c - 1));
    void markNotificationAsRead(n.id).then((res) => {
      if (res?.error) {
        toast.error(res.error.message);
        void load(filter);
      }
    });
  };

  const markAllRead = async () => {
    setMarkingAll(true);
    const res = await markAllNotificationsAsRead();
    setMarkingAll(false);
    if (res?.error) {
      toast.error(res.error.message);
      return;
    }
    setUnreadCount(0);
    if (!filter.read) {
      setItems([]);
      setTotal(0);
    } else {
      setItems((prev) => prev.map((x) => ({ ...x, isRead: true })));
    }
    router.refresh(); // overview cards show unread counts too
  };

  const hasMore = items.length < total;
  const emptyMessage =
    filter.unread && !filter.read
      ? "No unread notifications. You're all caught up."
      : filter.read && !filter.unread
        ? "No read notifications yet."
        : "No notifications yet.";

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={
            unreadCount > 0
              ? `Notifications, ${unreadCount} unread`
              : "Notifications"
          }
          className="relative size-10 rounded-xl border border-border bg-card shadow-sm hover:bg-muted"
        >
          <Bell className="size-5" />
          {unreadCount > 0 && (
            <span
              aria-hidden
              className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-none text-white ring-2 ring-background"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="flex w-[min(26rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-xl p-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-foreground">Notifications</h2>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0
                ? `${unreadCount} unread`
                : "You're all caught up"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllRead}
            disabled={unreadCount === 0 || markingAll}
            className="h-8 shrink-0 px-2 text-xs text-primary hover:bg-primary/10 hover:text-primary"
          >
            {markingAll ? (
              <Loader2 className="animate-spin motion-reduce:animate-none" />
            ) : (
              <CheckCheck />
            )}
            Mark all read
          </Button>
        </div>

        {/* Filter */}
        <fieldset className="flex items-center gap-5 border-b border-border bg-muted/40 px-4 py-2.5">
          <legend className="sr-only">Show notifications</legend>
          {(
            [
              ["unread", "Unread"],
              ["read", "Read"],
            ] as const
          ).map(([key, label]) => {
            const onlyOneTicked = filter[key] && !filter[key === "read" ? "unread" : "read"];
            return (
              <div key={key} className="flex items-center gap-2">
                <Checkbox
                  id={ids[key]}
                  checked={filter[key]}
                  disabled={onlyOneTicked}
                  onCheckedChange={(v) => toggleFilter(key, v === true)}
                  className="cursor-pointer"
                />
                <Label
                  htmlFor={ids[key]}
                  className={cn(
                    "cursor-pointer text-xs font-medium",
                    onlyOneTicked && "cursor-default",
                  )}
                >
                  {label}
                  {key === "unread" && unreadCount > 0 && (
                    <span className="ml-1 rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-semibold text-primary">
                      {unreadCount}
                    </span>
                  )}
                </Label>
              </div>
            );
          })}
        </fieldset>

        {/* List */}
        <div className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain">
          {status === "loading" ? (
            <ul aria-busy className="divide-y divide-border">
              {Array.from({ length: 4 }).map((_, i) => (
                <li key={i} className="flex gap-3 px-4 py-3">
                  <Skeleton className="size-8 shrink-0 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-2/3" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                </li>
              ))}
            </ul>
          ) : status === "error" ? (
            <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
              <AlertCircle className="size-6 text-destructive" />
              <p className="text-sm text-muted-foreground">
                Couldn&apos;t load notifications.
              </p>
              <Button variant="outline" size="sm" onClick={() => void load(filter)}>
                Try again
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
              <div className="rounded-full bg-muted p-3">
                <BellOff className="size-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">{emptyMessage}</p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((n) => {
                const meta = getNotificationMeta(n.type);
                const Icon = meta.icon;
                const href = getNotificationHref(n, scope);
                const rowClass = cn(
                  "flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none",
                  !n.isRead && "bg-primary/5",
                );
                const body = (
                  <>
                    <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", meta.iconBg)}>
                      <Icon className={cn("size-4", meta.iconColor)} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p
                          className={cn(
                            "text-sm text-foreground",
                            n.isRead ? "font-medium" : "font-semibold",
                          )}
                        >
                          {n.title}
                        </p>
                        {!n.isRead && (
                          <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary">
                            <span className="sr-only">Unread</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                        {n.message}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {formatNotificationTime(n.createdAt)}
                      </p>
                    </div>
                  </>
                );
                return (
                  <li key={n.id}>
                    {href ? (
                      <Link
                        href={href}
                        className={rowClass}
                        onClick={() => {
                          markOneRead(n);
                          setOpen(false);
                        }}
                      >
                        {body}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={cn(rowClass, n.isRead ? "cursor-default" : "cursor-pointer")}
                        onClick={() => markOneRead(n)}
                        aria-label={n.isRead ? undefined : `Mark "${n.title}" as read`}
                      >
                        {body}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {hasMore && status !== "loading" && status !== "error" && (
          <div className="border-t border-border p-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs"
              onClick={() => void load(filter, page + 1)}
              disabled={status === "loadingMore"}
            >
              {status === "loadingMore" && (
                <Loader2 className="animate-spin motion-reduce:animate-none" />
              )}
              Load more
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default NotificationBell;
