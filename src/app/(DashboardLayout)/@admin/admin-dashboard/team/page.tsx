export const dynamic = "force-dynamic";

import InviteAdminDialog from "@/components/Pages/Dashboard/Admin/Team/InviteAdminDialog";
import TeamManager from "@/components/Pages/Dashboard/Admin/Team/TeamManager";
import TeamStats from "@/components/Pages/Dashboard/Admin/Team/TeamStats";
import { isSuperAdmin } from "@/constants/role";
import { adminInvitationService } from "@/services/adminInvitation.service";
import { userService } from "@/services/user.service";
import { redirect } from "next/navigation";

// Super admin only: invite admins and manage pending invitations.
const TeamPage = async () => {
  const { data: session } = await userService.getSession();
  if (!isSuperAdmin(session?.user?.role)) {
    redirect("/admin-dashboard");
  }

  const [invitationsRes, adminsRes] = await Promise.all([
    adminInvitationService.getInvitations(),
    userService.getCustomersForAdmin({
      role: ["SUPER_ADMIN", "ADMIN"],
      limit: "100",
      sortBy: "createdAt",
      sortOrder: "asc",
    }),
  ]);

  const error = invitationsRes.error ?? adminsRes.error;
  const admins = adminsRes.data?.data ?? [];
  const invitations = invitationsRes.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Team
          </h1>
          <p className="text-sm text-muted-foreground">
            Invite admins and manage their access
          </p>
        </div>
        <InviteAdminDialog />
      </div>

      {error ? (
        <p className="text-destructive">{error.message}</p>
      ) : (
        <>
          <TeamStats admins={admins} invitations={invitations} />
          <TeamManager admins={admins} invitations={invitations} />
        </>
      )}
    </div>
  );
};

export default TeamPage;
