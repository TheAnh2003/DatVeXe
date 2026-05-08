import { AuthShell } from "@/components/layout/auth-shell";
import { LoginForm } from "@/components/layout/auth-forms";

export default function LoginPage() {
  return (
    <AuthShell title="Đăng nhập để quản lý booking và theo dõi chuyến đi" subtitle="Session-based bằng JWT cookie, nhẹ, dễ kiểm soát và đủ tốt cho demo production-ready.">
      <LoginForm />
    </AuthShell>
  );
}
