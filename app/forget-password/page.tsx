import { ForgotPasswordForm } from "../_components/auth/forms";
import StandaloneAuthPage from "../_components/auth/standalone-page";

export default function ForgetPasswordPage() {
  return (
    <StandaloneAuthPage
      headline="Let’s get you back on track."
      description="A reset link will help you return to the local updates and reports that matter to you."
    >
      <ForgotPasswordForm />
    </StandaloneAuthPage>
  );
}
