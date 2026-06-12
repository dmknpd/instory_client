import { CreateStoryForm } from "../../organisms/story/CreateStoryForm";

export function CreateStoryPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Create Story</h1>
      <CreateStoryForm />
    </div>
  );
}
