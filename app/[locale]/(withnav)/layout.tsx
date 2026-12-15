import Header from "@/base/header/header";
import { Suspense } from "react";

export default function NavLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Suspense fallback={null}>
        <Header />
      </Suspense>
      {children}
    </div>
  );
}
