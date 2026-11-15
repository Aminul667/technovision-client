"use server";

import { adminInvitationService } from "@/services/adminInvitation.service";
import { revalidatePath, revalidateTag } from "next/cache";

const TEAM_PATH = "/admin-dashboard/team";

export const inviteAdmin = async (payload: { email: string; name?: string }) => {
  const res = await adminInvitationService.createInvitation(payload);
  if (!res.error) revalidatePath(TEAM_PATH);
  return res;
};

export const resendAdminInvitation = async (id: string) => {
  const res = await adminInvitationService.resendInvitation(id);
  if (!res.error) revalidatePath(TEAM_PATH);
  return res;
};

export const revokeAdminInvitation = async (id: string) => {
  const res = await adminInvitationService.revokeInvitation(id);
  if (!res.error) revalidatePath(TEAM_PATH);
  return res;
};

export const acceptAdminInvitation = async (payload: {
  token: string;
  name: string;
  password: string;
}) => {
  const res = await adminInvitationService.acceptInvitation(payload);
  // A new admin shows up in the customers list and on the Team page.
  if (!res.error) {
    revalidateTag("admin-customers", "default");
    revalidatePath(TEAM_PATH);
  }
  return res;
};
