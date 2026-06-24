import ConfirmEmailPage from "@/src/components/pages/auth/ConfirmEmailPage";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense>
      <ConfirmEmailPage />
    </Suspense>
  );
}
