import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { AboutDoKitButton, WorkbenchInfo } from "./workbench-info";
import { ThemeSwitcher } from "./theme-switcher";
import styles from "./workbench.module.css";

function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label="DoKit home">
      <Image src="/dokit_logo.svg" alt="" width={36} height={36} className={styles.brandMark} />
      DoKit
    </Link>
  );
}

export function WorkbenchLayout({
  children,
  isLanding = false,
}: {
  children: ReactNode;
  isLanding?: boolean;
}) {
  return (
    <div className={`${styles.workbench} ${isLanding ? styles.landing : styles.categoryPage}`}>
      <Link className={styles.skipLink} href="#main">Skip to content</Link>
      <div className={styles.wrap}>
        <WorkbenchInfo>
          <header className={styles.siteNav}>
            <Brand />
            <nav className={styles.navMiddle} aria-label="Main navigation">
              <Link href="/tools">Tools</Link>
              <AboutDoKitButton>Why DoKit</AboutDoKitButton>
            </nav>
            <div className={styles.navActions}>
              <span className={styles.navFree}>Free. No account needed.</span>
              <ThemeSwitcher />
              <Link className={styles.navButton} href="/tools">
                Open the toolkit <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </header>
          {children}
          {!isLanding && (
            <footer className={styles.siteFooter}>
              <Brand />
              <div className={styles.footerLinks}>
                <AboutDoKitButton>About DoKit</AboutDoKitButton>
                <span>© {new Date().getFullYear()} DoKit</span>
              </div>
            </footer>
          )}
        </WorkbenchInfo>
      </div>
    </div>
  );
}
