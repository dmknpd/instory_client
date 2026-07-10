import { NavLink } from "@/src/components/atom/NavLink";

export default function NotFound() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground text-lg">Page not found</p>
      <NavLink href="/" asButton variant="default">
        Back to Login
      </NavLink>
    </div>
  );
}
