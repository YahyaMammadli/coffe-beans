import Header from "@/base/header/header";
import { Suspense } from "react";

export default function WithoutNavLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Suspense fallback={null}>
        <Header />
      </Suspense>
      {children}
    </div>
  );
}
