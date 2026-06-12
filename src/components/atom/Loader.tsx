import { Spinner } from "../ui/spinner";

interface LoaderProps {
  size?: number;
}

export const Loader = ({ size = 18 }: LoaderProps) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <Spinner className={`size-${size}`} />
    </div>
  );
};
