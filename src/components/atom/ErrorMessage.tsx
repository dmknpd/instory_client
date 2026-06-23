interface ErrorMessageProps {
  message?: string;
  variant?: "page" | "inline";
}

export const ErrorMessage = ({
  message = "Failed to load page",
  variant = "page",
}: ErrorMessageProps) => {
  if (variant === "inline")
    return <span className="text-red-500 text-4xl">{message}</span>;

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <span className="text-red-500 text-4xl">{message}</span>
    </div>
  );
};
