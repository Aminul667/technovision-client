export const dynamic = "force-dynamic";

import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumb";
import DashboardHeaderActions from "@/components/dashboard-header-actions";
import { isAdminRole, isSuperAdmin } from "@/constants/role";
import { userService } from "@/services/user.service";
import { notificationService } from "@/services/notification.service";
import NotificationBell from "@/components/notification-bell";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const DashboardLayout = async ({
  admin,
  user,
}: {
  children: React.ReactNode;
  admin: React.ReactNode;
  user: React.ReactNode;
}) => {
  const [{ data }, notifications] = await Promise.all([
    userService.getSession(),
    // Unread count for the header bell badge (the list loads on open).
    notificationService.getNotifications({ limit: 1 }),
  ]);

  const userInfo = data.user;
  const firstName = userInfo.name?.split(" ")[0] ?? "there";

  return (
    <SidebarProvider>
      <AppSidebar user={userInfo} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-3 px-4 border-b border-border bg-muted/50 rounded-b-md">
          <SidebarTrigger className="-ml-1 size-9 rounded-xl border border-border bg-card shadow-sm hover:bg-muted" />
          <Separator orientation="vertical" className="h-4" />
          <DynamicBreadcrumb />

          <div className="ml-auto flex items-center gap-3 lg:gap-4">
            <div className="hidden items-center gap-3 lg:flex">
              <div
                aria-hidden
                className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-xl"
              >
                👋
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-foreground">
                  {getGreeting()},{" "}
                  <span className="text-primary">{firstName}</span>!
                </p>
                <p className="text-xs text-muted-foreground">
                  Welcome back to your dashboard
                </p>
              </div>
            </div>

            <Separator orientation="vertical" className="hidden h-8 lg:block" />
            <NotificationBell
              scope={isAdminRole(userInfo.role) ? "admin" : "user"}
              initialUnread={notifications.data?.unreadCount ?? 0}
            />

            {isAdminRole(userInfo.role) && (
              <DashboardHeaderActions
                isSuperAdmin={isSuperAdmin(userInfo.role)}
              />
            )}
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {isAdminRole(userInfo.role) ? admin : user}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
