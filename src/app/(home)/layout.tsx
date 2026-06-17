import { Header } from "@/src/components/organisms/Header";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-1 mx-auto w-full max-w-7xl py-8 px-4 overflow-x-hidden">
        {children}
      </main>
    </>
  );
}
