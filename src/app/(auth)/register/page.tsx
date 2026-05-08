import { AuthShell } from "@/components/layout/auth-shell";
import { RegisterForm } from "@/components/layout/auth-forms";

export default function RegisterPage() {
  return (
    <AuthShell title="Tạo tài khoản khách hàng nhanh chóng" subtitle="Form validation rõ ràng, UI gọn và sẵn sàng mở rộng OTP hoặc social login khi cần.">
      <RegisterForm />
    </AuthShell>
  );
}
