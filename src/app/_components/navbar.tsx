// src/components/_components/auth-menu.tsx
/** biome-ignore-all assist/source/organizeImports: <explanation> */
"use client";

import Link from "next/link";
import { authClient } from "@/server/better-auth/client";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function AuthMenu() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  if (!session?.user) {
    return (
      <div className="flex gap-2">
        <Button variant="ghost" asChild>
          <Link href="/login">Login</Link>
        </Button>
        <Button asChild>
          <Link href="/register">Register</Link>
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {session.user.name ?? "Account"}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link href="/dashboard">Dashboard</Link>
        </DropdownMenuItem>

        {/** biome-ignore assist/source/useSortedAttributes: <explanation> */}
<DropdownMenuItem
          onClick={() => authClient.signOut()}
          className="text-red-600"
        >
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}