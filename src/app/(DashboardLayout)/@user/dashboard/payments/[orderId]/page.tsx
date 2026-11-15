export const dynamic = "force-dynamic";

import UserPaymentDetail from "@/components/Pages/Dashboard/User/Payment/UserPaymentDetail";
import { orderService } from "@/services/order.service";
import { notFound } from "next/navigation";

const UserPaymentDetailPage = async ({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) => {
  const { orderId } = await params;
  const { data, error } = await orderService.getPaymentDetail(orderId);

  if (error?.status === 404) {
    notFound();
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-5 text-sm text-destructive">
        {error.message}
      </div>
    );
  }

  if (!data) {
    notFound();
  }

  return <UserPaymentDetail payment={data} />;
};

export default UserPaymentDetailPage;