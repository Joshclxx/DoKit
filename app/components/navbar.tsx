"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "./theme-switcher";
import { getToolBySlug } from "@/lib/tools";
import { getKitBySlug } from "@/lib/kits";
import { BackButton } from "./back-button";

export function Navbar() {
  const pathname = usePathname();
  const tool = pathname.startsWith("/tools/") ? getToolBySlug(pathname.slice("/tools/".length)) : undefined;
  const kit = pathname.startsWith("/kits/") ? getKitBySlug(pathname.slice("/kits/".length)) : undefined;
  const isDetailPage = Boolean(tool || kit);
  const title = tool?.name ?? kit?.name ?? (pathname === "/tools" ? "All Tools" : pathname === "/kits" ? "Kits" : pathname === "/settings" ? "Settings" : "");
  const fallbackHref = tool ? "/tools" : kit ? "/kits" : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl md:hidden">
      <nav className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:px-6" aria-label="App navigation">
        {title ? (
          <>
            {isDetailPage && <BackButton fallbackHref={fallbackHref} iconOnly />}
            <span className={`min-w-0 flex-1 truncate text-base font-semibold ${isDetailPage ? "" : "pl-2"}`}>{title}</span>
          </>
        ) : (
          <Link href="/" className="flex min-w-0 flex-1 items-center" aria-label="DoKit home">
            <Image src="/dokit_logo_title.svg" alt="DoKit" width={138} height={41} priority className="h-9 w-auto" />
          </Link>
        )}
        <div className="flex shrink-0 items-center">
          <ThemeSwitcher />
        </div>
      </nav>
    </header>
  );
}
