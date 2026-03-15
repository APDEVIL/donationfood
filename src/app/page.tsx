// src/app/page.tsx
/** biome-ignore-all assist/source/useSortedAttributes: <explanation> */
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="mb-6 font-extrabold text-5xl">
        Food Waste Donation System
      </h1>
      <p className="mb-10 max-w-xl text-lg text-muted-foreground">
        Donate surplus food and help reduce waste while feeding those in need.
        Join our community of donors, volunteers, and NGOs.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/login"
          className={buttonVariants({ variant: "default" })}
        >
          Login
        </Link>
        <Link
          href="/register"
          className={buttonVariants({ variant: "outline" })}
        >
          Register
        </Link>
        <Link
          href="/dashboard"
          className={buttonVariants({ variant: "secondary" })}
        >
          Dashboard
        </Link>
      </div>
    </div>
  );
}