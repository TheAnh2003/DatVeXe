import { AuthShell } from "@/components/layout/auth-shell";
import { ForgotPasswordForm } from "@/components/layout/auth-forms";

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Mock flow quên mật khẩu" subtitle="Luồng hiện tại mô phỏng bước tiếp nhận yêu cầu. Có thể nối email provider hoặc OTP khi cần.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
