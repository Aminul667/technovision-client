export const dynamic = "force-dynamic";

import AcceptInviteForm, {
  InvalidInvite,
} from "@/components/Pages/Authentication/AcceptInviteForm";
import { adminInvitationService } from "@/services/adminInvitation.service";

// Landing page for the admin invitation email. The token is checked on the
// server before any form is shown.
const AcceptInvitePage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const params = await searchParams;
  const token = Array.isArray(params.token) ? params.token[0] : params.token;

  if (!token) {
    return (
      <InvalidInvite message="This invitation link is incomplete. Please use the full link from your email." />
    );
  }

  const { data, error } = await adminInvitationService.verifyInvitation(token);
  if (error || !data) {
    return (
      <InvalidInvite
        message={error?.message ?? "This invitation link is invalid."}
      />
    );
  }

  return <AcceptInviteForm token={token} invitation={data} />;
};

export default AcceptInvitePage;
