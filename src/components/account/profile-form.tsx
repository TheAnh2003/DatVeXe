"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

type ProfileFormProps = {
  user: {
    fullName: string;
    phone: string;
    avatar: string | null;
  };
};

export function ProfileForm({ user }: ProfileFormProps) {
  const [form, setForm] = useState({
    fullName: user.fullName,
    phone: user.phone,
    avatar: user.avatar || ""
  });
  const [isPending, startTransition] = useTransition();

  function submitProfile(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.message || "Không thể cập nhật hồ sơ");
        return;
      }
      toast.success("Cập nhật hồ sơ thành công");
    });
  }

  return (
    <form onSubmit={submitProfile} className="space-y-5">
      <FormField label="Họ và tên">
        <Input value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} />
      </FormField>
      <FormField label="Số điện thoại">
        <Input value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} />
      </FormField>
      <FormField label="Avatar URL" hint="Có thể để trống nếu chưa dùng ảnh đại diện.">
        <Input value={form.avatar} onChange={(event) => setForm((prev) => ({ ...prev, avatar: event.target.value }))} />
      </FormField>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Đang lưu..." : "Lưu thay đổi"}
      </Button>
    </form>
  );
}
