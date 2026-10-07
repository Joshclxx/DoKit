"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  sidebar: ReactNode;
  navbar: ReactNode;
  footer: ReactNode;
  mobileTabs: ReactNode;
}

export function AppShell({
  children,
  sidebar,
  navbar,
  footer,
  mobileTabs,
}: AppShellProps) {
  const pathname = usePathname();
  const isWorkbenchPage = pathname === "/" || /^\/kits\/[^/]+\/?$/.test(pathname);

  if (isWorkbenchPage) {
    return (
      <div className="dokit-system-shell">
        {sidebar}
        <div className="min-w-0 md:pl-72">{children}</div>
      </div>
    );
  }

  return (
    <div className="dokit-system-shell">
      {sidebar}
      {navbar}
      <div className="flex min-h-screen flex-1 flex-col md:pl-72">
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        {footer}
      </div>
      {mobileTabs}
    </div>
  );
}
