"use client";

import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <Button variant="outline" className="text-foreground" onClick={() => signOut({ callbackUrl: "/" })}>
      Выйти
    </Button>
  );
}
