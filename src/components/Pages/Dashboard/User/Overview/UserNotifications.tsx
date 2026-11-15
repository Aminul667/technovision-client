import NotificationLink from "@/components/Shared/UI/NotificationLink";
import { Bell } from "lucide-react";
import type { TDashboardNotifications } from "@/types/dashboard.type";
import {
  formatNotificationTime,
  getNotificationHref,
  getNotificationMeta,
} from "@/lib/notifications";

interface UserNotificationsProps {
  notifications: TDashboardNotifications;
}

const UserNotifications = ({ notifications }: UserNotificationsProps) => {
  const { unreadCount, recent } = notifications;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="relative rounded-xl bg-primary/5 p-2 ring-1 ring-primary/10">
            <Bell className="h-5 w-5 text-primary" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Notifications
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {unreadCount} unread message{unreadCount === 1 ? "" : "s"}
            </p>
          </div>
        </div>
      </div>

      {recent.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
          <div className="rounded-full bg-muted p-3">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </div>
          You&apos;re all caught up
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {recent.map((n) => {
            const meta = getNotificationMeta(n.type);
            const Icon = meta.icon;
            const href = getNotificationHref(n, "user");
            const content = (
              <>
                <div
                  className={`rounded-lg p-2 ring-1 ring-inset ${meta.iconBg} ring-black/5`}
                >
                  <Icon className={`h-4 w-4 ${meta.iconColor}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {n.title}
                    </p>
                    {!n.isRead && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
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
              <li key={n.id} className={!n.isRead ? "bg-primary/5" : ""}>
                <NotificationLink
                  notificationId={n.id}
                  isRead={n.isRead}
                  href={href}
                  className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-muted/50 sm:px-6"
                >
                  {content}
                </NotificationLink>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default UserNotifications;
