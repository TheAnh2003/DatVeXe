"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="secondary"
      onClick={() =>
        startTransition(async () => {
          const response = await fetch("/api/auth/logout", { method: "POST" });
          if (!response.ok) {
            toast.error("Không thể đăng xuất");
            return;
          }
          toast.success("Đăng xuất thành công");
          router.push("/");
          router.refresh();
        })
      }
      disabled={isPending}
    >
      {isPending ? "Đang đăng xuất..." : "Đăng xuất"}
    </Button>
  );
}
