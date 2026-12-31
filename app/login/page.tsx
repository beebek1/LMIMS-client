import { LoginForm } from "../_components/auth/forms";
import StandaloneAuthPage from "../_components/auth/standalone-page";

export default function LoginPage() {
  return (
    <StandaloneAuthPage
      headline="Welcome back!"
      description="Sign in to follow community-verified power, water, and internet updates around Nepal."
    >
      <LoginForm />
    </StandaloneAuthPage>
  );
}
