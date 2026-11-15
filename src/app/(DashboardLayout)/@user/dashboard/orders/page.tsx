export const dynamic = "force-dynamic";

import UserOrderList from "@/components/Pages/Dashboard/User/Order/UserOrderList";
import { orderService } from "@/services/order.service";

const UserOrdersPage = async () => {
  const { data, error } = await orderService.getOrders();

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md mb-10">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">My Orders</h1>
          </div>
          <p className="text-muted-foreground">Review your order history</p>
        </div>
      </div>
      <UserOrderList orders={data ?? []} />
    </div>
  );
};

export default UserOrdersPage;