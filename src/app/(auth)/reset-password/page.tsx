import ResetPasswordPage from "@/src/components/pages/auth/ResetPasswordPage";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense>
      <ResetPasswordPage />
    </Suspense>
  );
}
