import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ConfirmationPageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

const ConfirmationPage = async ({ searchParams }: ConfirmationPageProps) => {
  const params = await searchParams;
  const orderId = params.orderId;

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <Card className="py-0 overflow-hidden">
        <CardContent className="py-10 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center size-16 rounded-full bg-success/10">
            <CheckCircle2 className="size-8 text-success" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-semibold text-foreground">
              Order Confirmed!
            </h1>
            <p className="text-sm text-muted-foreground">
              Thank you for your purchase. We&apos;ll send you a confirmation
              email shortly.
            </p>
          </div>

          {orderId && (
            <div className="w-full rounded-lg bg-muted/40 px-4 py-3 text-sm">
              <span className="text-muted-foreground">Order ID: </span>
              <span className="font-mono font-medium text-foreground">
                {orderId}
              </span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
            <Button
              asChild
              className="flex-1 bg-primary cursor-pointer"
            >
              <Link href="/products">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 cursor-pointer">
              <Link href="/">Go to Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConfirmationPage;