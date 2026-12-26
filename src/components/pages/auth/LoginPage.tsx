import { LoginForm } from "@/src/components/organisms/auth/LoginForm";
import { TestCredentials } from "../../molecule/TestCredentials";

export function LoginPage() {
  return (
    <main className="flex-1 flex items-center justify-center">
      <LoginForm />
      <TestCredentials />
    </main>
  );
}
