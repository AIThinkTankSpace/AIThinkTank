import type { Metadata, Viewport } from "next";
import AppSetup from "@/components/path/AppSetup";

// Lets people put this path on their phone like an app.
export const metadata: Metadata = {
  manifest: "/for/office-and-bank-staff/manifest.webmanifest",
  appleWebApp: { capable: true, title: "AI Steps" },
};
export const viewport: Viewport = { themeColor: "#E6EDF3" };

export default function OfficePathLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppSetup />
      {children}
    </>
  );
}
