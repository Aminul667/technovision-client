"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { markNotificationAsRead } from "@/actions/notification.action";
import { cn } from "@/lib/utils";

interface NotificationLinkProps {
  notificationId: string;
  isRead: boolean;
  href: string | null;
  className?: string;
  children: React.ReactNode;
}

const NotificationLink = ({
  notificationId,
  isRead,
  href,
  className,
  children,
}: NotificationLinkProps) => {
  const router = useRouter();

  const markRead = () => {
    if (isRead) return;
    void markNotificationAsRead(notificationId).then((res) => {
      if (!res?.error) router.refresh();
    });
  };

  if (href) {
    return (
      <Link href={href} className={className} onClick={markRead}>
        {children}
      </Link>
    );
  }

  if (isRead) {
    return <div className={className}>{children}</div>;
  }

  return (
    <button
      type="button"
      onClick={markRead}
      className={cn("w-full cursor-pointer text-left", className)}
      aria-label="Mark notification as read"
    >
      {children}
    </button>
  );
};

export default NotificationLink;
