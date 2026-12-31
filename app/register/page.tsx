import { SignupForm } from "../_components/auth/forms";
import StandaloneAuthPage from "../_components/auth/standalone-page";

export default function RegisterPage() {
  return (
    <StandaloneAuthPage
      headline="Stay connected to your community."
      description="Join neighbors sharing reliable updates about local service disruptions."
    >
      <SignupForm />
    </StandaloneAuthPage>
  );
}
