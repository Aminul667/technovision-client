export const dynamic = "force-dynamic";

import UserOrderDetail from "@/components/Pages/Dashboard/User/Order/UserOrderDetail";
import { orderService } from "@/services/order.service";
import { notFound } from "next/navigation";

const UserOrderDetailPage = async ({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) => {
  const { orderId } = await params;
  const { data, error } = await orderService.getOrderById(orderId);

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

  return <UserOrderDetail order={data} />;
};

export default UserOrderDetailPage;