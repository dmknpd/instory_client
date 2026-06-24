import { CreateStoryPage } from "@/src/components/pages/story/CreateStoryPage";
import { Suspense } from "react";

export default async function Page() {
  return (
    <Suspense>
      <CreateStoryPage />
    </Suspense>
  );
}
