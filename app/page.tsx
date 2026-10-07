import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ProjectPromo } from "./components/project-promo";
import { DataCleanupPreview } from "./components/data-cleanup-preview";
import { AboutDoKitButton } from "./components/workbench-info";
import { WorkbenchLayout } from "./components/workbench-layout";
import { tools } from "@/lib/tools";
import styles from "./components/workbench.module.css";

export default function Home() {
  return (
    <WorkbenchLayout isLanding>
      <main id="main" tabIndex={-1} className={styles.landingMain}>
        <section className={styles.landingSection} aria-labelledby="hero-heading">
          <div className={styles.hero}>
            <div>
              <p className={styles.eyebrow}><span className={styles.statusDot} />{tools.length} useful tools. Zero hoops.</p>
              <h1 id="hero-heading">Less busywork.<br /><span>More done.</span></h1>
              <p className={styles.heroCopy}>For the little jobs between the big ideas. Make an invoice, clean a list, compress an image. Get on with your day.</p>
              <div className={styles.actions}>
                <Link className={styles.buttonPrimary} href="/tools">Find your tool <ArrowRight size={20} aria-hidden="true" /></Link>
                <Link className={styles.buttonSecondary} href="/tools/data-cleanup-suite">See it in action <ArrowUpRight size={20} aria-hidden="true" /></Link>
              </div>
              <p className={styles.heroNote}>
                <Check size={13} aria-hidden="true" />Free to use. No sign-up.
                <AboutDoKitButton className={styles.landingAbout}>About DoKit</AboutDoKitButton>
              </p>
            </div>
            <DataCleanupPreview />
          </div>
          <ProjectPromo toolCount={tools.length} />
        </section>
      </main>
    </WorkbenchLayout>
  );
}
