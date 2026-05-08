"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      size="sm"
      variant="ghost"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          const confirmed = window.confirm("Bạn có chắc muốn hủy đơn này?");
          if (!confirmed) {
            return;
          }

          const response = await fetch(`/api/bookings/${bookingId}/cancel`, { method: "PATCH" });
          const payload = await response.json();

          if (!response.ok) {
            toast.error(payload.message || "Không thể hủy đơn");
            return;
          }

          toast.success("Đã hủy đơn");
          router.refresh();
        })
      }
    >
      {isPending ? "Đang hủy..." : "Hủy đơn"}
    </Button>
  );
}
