import type { Metadata } from "next";
import "./globals.css";
import { agencyName } from "@/lib/site";

export const metadata: Metadata = {
  title: `${agencyName} | Websites that move your business forward`,
  description: "Premium, responsive websites for local businesses, restaurants, tuition centres, events and digital stores.",
  keywords: ["website design", "business website", "landing page", "web development", "India"],
  openGraph: { title: `${agencyName} — Digital experiences for growing businesses`, description: "Premium websites designed to turn visitors into customers.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="te"><body>{children}</body></html>;
}
