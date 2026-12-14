"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageMesh } from "@/components/seo/PageMesh";
import { BackToTop } from "@/components/layout/BackToTop";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WhatsAppConcierge } from "@/components/layout/WhatsAppConcierge";

/** Ad landing routes stay focused on the form. The rest of the site keeps full chrome. */
function isFocusedLanding(path: string) {
  return path === "/enquiry" || path.startsWith("/enquiry/");
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";

  if (isFocusedLanding(path)) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">{children}</main>
      <PageMesh path={path} />
      <Footer />
      <BackToTop />
      <WhatsAppConcierge />
      <MobileBottomNav />
    </>
  );
}
