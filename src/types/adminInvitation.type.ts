export type TInvitationStatus = "PENDING" | "ACCEPTED" | "REVOKED" | "EXPIRED";

export type TAdminInvitation = {
  id: string;
  email: string;
  name: string | null;
  status: TInvitationStatus;
  expiresAt: string;
  acceptedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
  invitedBy: { id: string; name: string; email: string };
};

export type TVerifiedInvitation = {
  email: string;
  name: string | null;
};
