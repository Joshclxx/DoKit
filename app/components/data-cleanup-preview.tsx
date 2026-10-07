import Link from "next/link";
import { ArrowRight, Check, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import styles from "./workbench.module.css";

export function DataCleanupPreview() {
  return (
    <div className={styles.workbenchVisual} role="group" aria-label="Data Cleanup Suite example">
      <div className={styles.visualGrid} aria-hidden="true" />
      <p className={styles.visualCaption}>a small tool. a surprisingly good feeling.</p>
      <div className={styles.demoWindow}>
        <div className={styles.windowTop}>
          <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
          <p>dokit / data-cleanup</p>
          <LockKeyhole size={12} aria-hidden="true" />
        </div>
        <div className={styles.windowBody}>
          <h2 className={styles.windowTitle}><Sparkles size={18} aria-hidden="true" />Data Cleanup Suite</h2>
          <p className={styles.windowSub}>Messy list in. Clean list out.</p>
          <div className={styles.demoColumns}>
            <div>
              <p className={styles.demoLabel}>Your text <span>5 lines</span></p>
              <div className={styles.demoCode}>
                <span>launch checklist</span><span>invoice draft</span>
                <span className={styles.duplicate}>launch checklist</span><span>next idea</span>
                <span className={styles.duplicate}>invoice draft</span>
              </div>
            </div>
            <div>
              <p className={styles.demoLabel}>The good stuff <span>3 lines</span></p>
              <div className={`${styles.demoCode} ${styles.demoOutput}`}>
                <span>launch checklist</span><span>invoice draft</span><span>next idea</span>
              </div>
            </div>
          </div>
          <div className={styles.demoOptions}>
            <span><Check size={12} aria-hidden="true" />Trim whitespace</span>
            <span><Check size={12} aria-hidden="true" />Remove duplicates</span>
          </div>
          <div className={styles.demoBottom}>
            <p>2 duplicates removed. Nice.</p>
            <Link href="/tools/data-cleanup-suite">Try it yourself <ArrowRight size={13} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <div className={styles.floatingCheck}>
        <ShieldCheck size={27} aria-hidden="true" />
        <div><strong>Your text stays yours.</strong><p>Processed right in your browser.</p></div>
      </div>
    </div>
  );
}
