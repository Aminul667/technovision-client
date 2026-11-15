"use client";

import {
  resendAdminInvitation,
  revokeAdminInvitation,
} from "@/actions/adminInvitation.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import StatusPill, { TPillTone } from "@/components/Shared/UI/StatusPill";
import { adminTable } from "@/components/Shared/UI/adminTable";
import { formatRole } from "@/constants/role";
import { cn } from "@/lib/utils";
import { TAdminInvitation } from "@/types/adminInvitation.type";
import { TAdminCustomerRow, TUserStatus } from "@/types/user.type";
import {
  Mail,
  RefreshCw,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import UpdateCustomerStatusDialog from "../Customer/UpdateCustomerStatusDialog";

// ---------------------------------------------------------------------------
// One list for the whole team: admins plus people who've been invited but
// haven't joined yet. Accepted invitations are already admins, and revoked
// ones are noise, so neither is shown.
// ---------------------------------------------------------------------------

type TTab = "ALL" | "ADMINS" | "INVITED";

type TMemberRow =
  | { kind: "admin"; id: string; admin: TAdminCustomerRow }
  | { kind: "invite"; id: string; invitation: TAdminInvitation };

const ACCOUNT_TONE: Record<TUserStatus, TPillTone> = {
  ACTIVE: "success",
  SUSPENDED: "warning",
  BANNED: "destructive",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const titleCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

// Super admin → admins → pending invitations → expired invitations.
const rank = (row: TMemberRow) => {
  if (row.kind === "admin") return row.admin.role === "SUPER_ADMIN" ? 0 : 1;
  return row.invitation.status === "PENDING" ? 2 : 3;
};

const TeamManager = ({
  admins,
  invitations,
}: {
  admins: TAdminCustomerRow[];
  invitations: TAdminInvitation[];
}) => {
  const [tab, setTab] = useState<TTab>("ALL");

  const adminRows: TMemberRow[] = admins.map((a) => ({
    kind: "admin",
    id: `admin-${a.id}`,
    admin: a,
  }));
  const inviteRows: TMemberRow[] = invitations
    .filter((i) => i.status === "PENDING" || i.status === "EXPIRED")
    .map((i) => ({ kind: "invite", id: `invite-${i.id}`, invitation: i }));

  const rows = (
    tab === "ADMINS"
      ? adminRows
      : tab === "INVITED"
        ? inviteRows
        : [...adminRows, ...inviteRows]
  )
    .slice()
    .sort((a, b) => rank(a) - rank(b));

  const tabs: { key: TTab; label: string; count: number }[] = [
    { key: "ALL", label: "All", count: adminRows.length + inviteRows.length },
    { key: "ADMINS", label: "Admins", count: adminRows.length },
    { key: "INVITED", label: "Invited", count: inviteRows.length },
  ];

  return (
    <section className={adminTable.card}>
      <div
        className={cn(
          adminTable.toolbar,
          "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <div role="tablist" className="inline-flex rounded-lg bg-muted p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                tab === t.key
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs",
                  tab === t.key
                    ? "bg-primary/10 text-primary"
                    : "bg-card text-muted-foreground",
                )}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Invitation links expire after 72 hours and work once.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className={`${adminTable.table} min-w-[760px]`}>
          <thead>
            <tr className={adminTable.headRow}>
              <th className={adminTable.th}>Member</th>
              <th className={adminTable.th}>Role</th>
              <th className={adminTable.th}>Status</th>
              <th className={adminTable.th}>Date</th>
              <th className={`${adminTable.th} w-20 text-center`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center gap-3 text-muted-foreground">
                    <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                      {tab === "INVITED" ? (
                        <Mail className="size-6" />
                      ) : (
                        <Users className="size-6" />
                      )}
                    </div>
                    <p className="text-sm">
                      {tab === "INVITED"
                        ? "No open invitations. Use “Invite” to add an admin."
                        : "No team members yet."}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((row) =>
                row.kind === "admin" ? (
                  <AdminRow key={row.id} admin={row.admin} />
                ) : (
                  <InvitationRow key={row.id} invitation={row.invitation} />
                ),
              )
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

// ---------------------------------------------------------------------------

const AdminRow = ({ admin }: { admin: TAdminCustomerRow }) => {
  const [statusOpen, setStatusOpen] = useState(false);
  const isSuper = admin.role === "SUPER_ADMIN";

  return (
    <tr className={adminTable.row}>
      <td className={adminTable.td}>
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {admin.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">{admin.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {admin.email}
            </p>
          </div>
        </div>
      </td>
      <td className={adminTable.td}>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-sm font-medium",
            isSuper ? "text-warning" : "text-foreground",
          )}
        >
          {isSuper && <ShieldCheck className="size-4" />}
          {formatRole(admin.role)}
        </span>
      </td>
      <td className={adminTable.td}>
        <StatusPill tone={ACCOUNT_TONE[admin.status] ?? "success"}>
          {titleCase(admin.status ?? "ACTIVE")}
        </StatusPill>
      </td>
      <td className={adminTable.tdMuted}>
        Joined {formatDate(admin.createdAt)}
      </td>
      <td className={`${adminTable.td} text-center`}>
        {/* The super admin's status can never be changed. */}
        {isSuper ? (
          <span className="text-xs text-muted-foreground">—</span>
        ) : (
          <>
            <ActionMenu
              actions={[
                {
                  icon: UserCog,
                  label: "Change status",
                  color: "text-primary",
                  onClick: () => setStatusOpen(true),
                },
              ]}
            />
            <UpdateCustomerStatusDialog
              userId={admin.id}
              currentStatus={admin.status}
              customerName={admin.name}
              open={statusOpen}
              onOpenChange={setStatusOpen}
            />
          </>
        )}
      </td>
    </tr>
  );
};

const InvitationRow = ({ invitation }: { invitation: TAdminInvitation }) => {
  const router = useRouter();
  const [revokeOpen, setRevokeOpen] = useState(false);
  const expired = invitation.status === "EXPIRED";

  const resend = async () => {
    const toastId = toast.loading("Resending invitation...");
    try {
      const res = await resendAdminInvitation(invitation.id);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success(`New link sent to ${invitation.email}`, { id: toastId });
      router.refresh();
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    }
  };

  return (
    <tr className={adminTable.row}>
      <td className={adminTable.td}>
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Mail className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">
              {invitation.name || invitation.email}
            </p>
            {invitation.name && (
              <p className="truncate text-xs text-muted-foreground">
                {invitation.email}
              </p>
            )}
          </div>
        </div>
      </td>
      <td className={adminTable.td}>Admin</td>
      <td className={adminTable.td}>
        <StatusPill tone={expired ? "warning" : "primary"}>
          {expired ? "Expired" : "Invited"}
        </StatusPill>
      </td>
      <td
        className={adminTable.tdMuted}
        title={`Invited by ${invitation.invitedBy.name}`}
      >
        <p>Invited {formatDate(invitation.createdAt)}</p>
        <p className={cn("text-xs", expired && "text-warning")}>
          {expired ? "Expired" : "Expires"}{" "}
          {formatDateTime(invitation.expiresAt)}
        </p>
      </td>
      <td className={`${adminTable.td} text-center`}>
        <ActionMenu
          actions={[
            {
              icon: RefreshCw,
              label: "Resend invitation",
              color: "text-primary",
              onClick: resend,
            },
            {
              icon: X,
              label: "Revoke invitation",
              color: "text-destructive",
              onClick: () => setRevokeOpen(true),
            },
          ]}
        />
        <ConfirmDialog
          open={revokeOpen}
          onOpenChange={setRevokeOpen}
          title="Revoke invitation"
          description={`The link sent to ${invitation.email} will stop working. You can invite them again later.`}
          confirmLabel="Revoke"
          onConfirm={async () => {
            const res = await revokeAdminInvitation(invitation.id);
            if (!res.error) router.refresh();
            return res;
          }}
        />
      </td>
    </tr>
  );
};

export default TeamManager;
