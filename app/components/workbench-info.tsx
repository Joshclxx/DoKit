"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { ArrowRight, Check, Globe, ShieldCheck, X } from "lucide-react";
import styles from "./workbench.module.css";

const OpenInfoContext = createContext<(() => void) | null>(null);

export function WorkbenchInfo({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <OpenInfoContext.Provider value={() => dialogRef.current?.showModal()}>
      {children}
      <dialog ref={dialogRef} className={styles.infoDialog} aria-labelledby="about-dokit-heading">
        <form method="dialog">
          <button className={styles.dialogClose} aria-label="Close about DoKit">
            <X size={20} aria-hidden="true" />
          </button>
        </form>
        <p className={styles.eyebrow}>A little less busywork</p>
        <h2 id="about-dokit-heading">Your work. Your browser.</h2>
        <p>DoKit brings the small, useful tools for everyday work into one place. Open what you need and get straight to it.</p>
        <ul className={styles.infoList}>
          <li><ShieldCheck aria-hidden="true" /><div><h3>Local first</h3><p>Most tools process your text and files right on your device.</p></div></li>
          <li><Globe aria-hidden="true" /><div><h3>Clear about connections</h3><p>Tools that use the network are marked, with an explanation of what leaves your browser.</p></div></li>
          <li><Check aria-hidden="true" /><div><h3>Open and get going</h3><p>No account to create. Pick a category, choose a tool, and make something happen.</p></div></li>
        </ul>
        <form method="dialog">
          <button className={styles.buttonPrimary}>Got it <ArrowRight size={18} aria-hidden="true" /></button>
        </form>
      </dialog>
    </OpenInfoContext.Provider>
  );
}

export function AboutDoKitButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const openInfo = useContext(OpenInfoContext);
  if (!openInfo) throw new Error("AboutDoKitButton requires WorkbenchInfo.");

  return <button type="button" className={className} onClick={openInfo}>{children}</button>;
}
