import OrderResultPage from "@/components/Pages/Checkout/OrderResultPage";

interface PageProps {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}

const Page = async ({ params, searchParams }: PageProps) => {
  const { orderId } = await params;
  const sp = await searchParams;

  return (
    <OrderResultPage
      orderId={orderId}
      orderNumber={sp.orderNumber ?? null}
      paymentIntentClientSecret={sp.payment_intent_client_secret ?? null}
    />
  );
};

export default Page;
