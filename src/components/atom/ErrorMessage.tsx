interface ErrorMessageProps {
  message?: string;
}

export const ErrorMessage = ({
  message = "Failed to load page",
}: ErrorMessageProps) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <span className="text-red-500 text-4xl">{message}</span>
    </div>
  );
};
