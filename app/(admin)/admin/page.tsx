import { Suspense } from "react";
import AdminPage from "@/components/pages/admin/admin";
import AdminUser from "@/components/pages/admin/components/admin-user";

export default function Page() {
  return (
    <>
      <Suspense fallback={null}>
        <AdminUser />
      </Suspense>
      <AdminPage />
    </>
  );
}
