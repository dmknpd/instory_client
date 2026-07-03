import { Spinner } from "@/src/components/ui/spinner";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  variant?: "page" | "inline";
}

const sizeMap = {
  sm: "size-4",
  md: "size-6",
  lg: "size-10",
} as const;

export const Loader = ({ size = "md", variant = "page" }: LoaderProps) => {
  if (variant === "inline") {
    return (
      <div className="flex items-center justify-center w-full py-8">
        <Spinner className={sizeMap[size]} />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <Spinner className={sizeMap[size]} />
    </div>
  );
};
