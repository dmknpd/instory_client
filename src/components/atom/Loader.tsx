import { Spinner } from "@/src/components/ui/spinner";

interface LoaderProps {
  size?: number;
  variant?: "page" | "inline";
}

export const Loader = ({ size = 18, variant = "page" }: LoaderProps) => {
  if (variant === "inline") return <Spinner className={`size-${size}`} />;

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <Spinner className={`size-${size}`} />
    </div>
  );
};
