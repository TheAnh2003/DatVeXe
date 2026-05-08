"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({ email: "user@luxride.vn", password: "User@123" });

  function submitLogin(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.message || "Đăng nhập thất bại");
        return;
      }

      toast.success("Đăng nhập thành công");
      router.push(payload.redirectTo || "/account");
      router.refresh();
    });
  }

  return (
    <form onSubmit={submitLogin} className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-ocean">Secure access</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Đăng nhập tài khoản</h1>
        <p className="mt-2 text-sm text-slate-500">Dùng tài khoản seed sẵn hoặc tạo tài khoản mới để trải nghiệm luồng đặt xe.</p>
      </div>
      <FormField label="Email">
        <Input type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
      </FormField>
      <FormField label="Mật khẩu">
        <Input type="password" value={form.password} onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))} />
      </FormField>
      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        Demo nhanh:
        <div className="mt-2">User: `user@luxride.vn / User@123`</div>
        <div>Admin: `admin@luxride.vn / Admin@123`</div>
        <div>Driver: `driver1@luxride.vn / Driver@123`</div>
      </div>
      <div className="flex items-center justify-between text-sm">
        <Link href="/forgot-password" className="text-ocean">
          Quên mật khẩu?
        </Link>
        <Link href="/register" className="text-slate-500">
          Chưa có tài khoản?
        </Link>
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
      </Button>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });

  function submitRegister(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.message || "Không thể tạo tài khoản");
        return;
      }

      toast.success("Tạo tài khoản thành công");
      router.push("/login");
    });
  }

  return (
    <form onSubmit={submitRegister} className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-ocean">Create account</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Đăng ký khách hàng</h1>
        <p className="mt-2 text-sm text-slate-500">Sau khi đăng ký, bạn có thể quản lý booking, lịch sử chuyến và trạng thái đơn.</p>
      </div>
      <FormField label="Họ và tên">
        <Input value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} />
      </FormField>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Email">
          <Input type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
        </FormField>
        <FormField label="Số điện thoại">
          <Input value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} />
        </FormField>
      </div>
      <FormField label="Mật khẩu">
        <Input type="password" value={form.password} onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))} />
      </FormField>
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Đang tạo..." : "Tạo tài khoản"}
      </Button>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isPending, startTransition] = useTransition();

  function submitForgotPassword(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.message || "Không thể xử lý yêu cầu");
        return;
      }
      toast.success(payload.message);
    });
  }

  return (
    <form onSubmit={submitForgotPassword} className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-ocean">Recovery flow</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Khôi phục mật khẩu</h1>
        <p className="mt-2 text-sm text-slate-500">Luồng hiện tại đang mock bước tiếp nhận yêu cầu. Có thể nối email/OTP ở bước tiếp theo.</p>
      </div>
      <FormField label="Email">
        <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </FormField>
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Đang gửi..." : "Gửi yêu cầu"}
      </Button>
    </form>
  );
}
