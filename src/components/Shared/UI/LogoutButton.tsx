"use client";

import { authClient } from "@/lib/auth-client";
import { resetGuestCart } from "@/actions/cart.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const LogoutButton = ({ isButton = true }: { isButton?: boolean }) => {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      // Drop the guest cart id so the next person on this browser doesn't
      // inherit (and later merge) this session's guest cart.
      await resetGuestCart();
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/login");
          },
        },
      });
      router.refresh();

      // Redirect to login
      // router.push("/sign-in");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Something went wrong while logging out");
    }
  };
  return (
    <>
      {isButton ? (
        <Button onClick={handleLogout} className="cursor-pointer">
          Logout
        </Button>
      ) : (
        <span onClick={handleLogout} className="cursor-pointer w-full">
          Logout
        </span>
      )}
    </>
  );
};

export default LogoutButton;
