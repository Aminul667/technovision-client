import StatCard from "@/components/Shared/UI/StatCard";
import { TAdminInvitation } from "@/types/adminInvitation.type";
import { TAdminCustomerRow } from "@/types/user.type";
import { Clock, MailWarning, ShieldCheck, Users } from "lucide-react";

/**
 * Headline numbers for the Team page, computed from the admin and invitation
 * lists the page already loads (no extra request).
 */
const TeamStats = ({
  admins,
  invitations,
}: {
  admins: TAdminCustomerRow[];
  invitations: TAdminInvitation[];
}) => {
  const isActive = (a: TAdminCustomerRow) => !a.status || a.status === "ACTIVE";
  const active = admins.filter(isActive).length;
  const restricted = admins.length - active;
  const superAdmins = admins.filter((a) => a.role === "SUPER_ADMIN").length;
  const pending = invitations.filter((i) => i.status === "PENDING").length;
  const expired = invitations.filter((i) => i.status === "EXPIRED").length;
  const accepted = invitations.filter((i) => i.status === "ACCEPTED").length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Team Members"
        value={admins.length.toLocaleString("en-GB")}
        icon={Users}
        tone="primary"
        note={`${superAdmins} super admin · ${admins.length - superAdmins} admin${admins.length - superAdmins === 1 ? "" : "s"}`}
      />
      <StatCard
        label="Active"
        value={active.toLocaleString("en-GB")}
        icon={ShieldCheck}
        tone="success"
        note={
          restricted > 0
            ? `${restricted} suspended or banned`
            : "Everyone has access"
        }
      />
      <StatCard
        label="Pending Invitations"
        value={pending.toLocaleString("en-GB")}
        icon={Clock}
        tone={pending > 0 ? "warning" : "muted"}
        note={`${accepted} accepted so far`}
      />
      <StatCard
        label="Expired Invitations"
        value={expired.toLocaleString("en-GB")}
        icon={MailWarning}
        tone="muted"
        note={expired > 0 ? "Resend to issue a new link" : "None expired"}
      />
    </div>
  );
};

export default TeamStats;
