import Loading from "@/app/loading";
import Profile from "@/components/pages/profile/profile";
import { Suspense } from "react";

export const metadata = {
  title: "Coffee Shop | Profile",
  description: "Profile Page",
};

export default function ProfilePage() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-[#1e1612] px-4 pt-32 pb-16 text-white">
      <Suspense fallback={<Loading />}>
        <Profile />
      </Suspense>
    </main>
  );
}
