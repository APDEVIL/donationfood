"use client";

import type * as React from "react";
import { TRPCReactProvider } from "@/trpc/react";

/* -----------------------------------------------------
   GLOBAL PROVIDERS
----------------------------------------------------- */

export function Providers({ children }: { children: React.ReactNode }) {
  return <TRPCReactProvider>{children}</TRPCReactProvider>;
}