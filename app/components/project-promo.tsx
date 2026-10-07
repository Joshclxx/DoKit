import Image from "next/image";
import Link from "next/link";
import { AlignLeft, ArrowUpRight, Check, CodeXml, FileText, type LucideIcon } from "lucide-react";
import styles from "./project-promo.module.css";

interface PromoScene {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  icon: LucideIcon;
  steps: readonly [string, string];
}

// Three four-second scenes match the staggered twelve-second CSS animation.
const scenes: readonly PromoScene[] = [
  {
    id: "business",
    eyebrow: "For your next client",
    headline: "Draft it. Send it. Done.",
    description: "Quotes, proposals, invoices. Keep work moving.",
    icon: FileText,
    steps: ["Your next idea", "Ready to send"],
  },
  {
    id: "text",
    eyebrow: "For the little fixes",
    headline: "Messy in. Ready out.",
    description: "Clean a list. Extract the text. Make room for more.",
    icon: AlignLeft,
    steps: ["A messy list", "All cleaned up"],
  },
  {
    id: "developer",
    eyebrow: "For what you're building",
    headline: "Less setup. More making.",
    description: "Test a request, decode data, and get back to building.",
    icon: CodeXml,
    steps: ["A tricky task", "Moving again"],
  },
];

function PromoScenes() {
  return (
    <div className={styles.stage} aria-hidden="true">
      {scenes.map((scene) => {
        const Icon = scene.icon;
        return (
          <div className={styles.scene} key={scene.id}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}>{scene.eyebrow}</p>
              <h3>{scene.headline}</h3>
              <p className={styles.description}>{scene.description}</p>
            </div>
            <div className={styles.workflow}>
              <span className={styles.workflowIcon}><Icon size={21} /></span>
              <span>{scene.steps[0]}</span>
              <span className={styles.result}><Check size={12} />{scene.steps[1]}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ProjectPromo({ toolCount }: { toolCount: number }) {
  return (
    <aside className={styles.promo} aria-label="DoKit promotional banner">
      <div className={styles.brand}>
        <span className={styles.spotlight}>Project spotlight</span>
        <div className={styles.wordmark}>
          <Image src="/dokit_logo.svg" alt="" width={34} height={34} />
          <h2>DoKit</h2>
        </div>
        <p>{toolCount} tools. Zero hoops.</p>
      </div>
      <p className={styles.srOnly}>Free tools for client paperwork, text cleanup, and development. No account needed.</p>
      <PromoScenes />
      <div className={styles.actions}>
        <Link className={styles.explore} href="/tools">Explore tools <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <span className={styles.freeNote}>Free. No sign-up.</span>
      </div>
      <div className={styles.timeline} aria-hidden="true">
        {scenes.map((scene) => <span className={styles.track} key={scene.id}><span className={styles.fill} /></span>)}
      </div>
    </aside>
  );
}
