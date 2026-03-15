import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/styles/globals.css";
import { Providers } from "./providers"; // ✅ correct
import { Footer } from "./_components/footer"; // ✅ named import only

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Food Donation Platform",
  description: "Food waste donation and redistribution system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <main className="flex-1">{children}</main>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}