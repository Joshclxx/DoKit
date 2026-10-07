import Link from "next/link";
import {
  AlignLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  FileText,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import type { Kit } from "@/lib/kits";
import type { Category, Tool } from "@/lib/tools";
import styles from "./workbench.module.css";

interface CategoryPresentation {
  icon: LucideIcon;
  description: string;
}

const categoryPresentation: Record<string, CategoryPresentation> = {
  "freelance-business": { icon: BriefcaseBusiness, description: "Quotes, invoices, proposals, and client paperwork." },
  "certificates-documents": { icon: FileText, description: "Create resumes, certificates, badges, and PDFs." },
  "developer-tools": { icon: CodeXml, description: "Test APIs, build configs, and decode data." },
  "data-text": { icon: AlignLeft, description: "Clean up lists, extract text, and build tables." },
  "media-assets": { icon: ImageIcon, description: "Work with images, QR codes, icons, and color." },
};

const toolIcons: Record<Category, LucideIcon> = {
  Text: AlignLeft,
  Planning: FileText,
  Numbers: BriefcaseBusiness,
  Developer: CodeXml,
  Media: ImageIcon,
  Links: Globe,
  PDF: FileText,
};

export function getCategoryPresentation(kit: Kit): CategoryPresentation {
  return categoryPresentation[kit.slug] ?? { icon: LayoutGrid, description: kit.description };
}

export function WorkbenchToolCard({ tool }: { tool: Tool }) {
  const Icon = toolIcons[tool.category];

  return (
    <Link
      className={styles.toolCard}
      href={`/tools/${tool.slug}`}
      title={tool.networkNote ? `${tool.description}. ${tool.networkNote}` : tool.description}
    >
      <span className={styles.toolIcon}><Icon size={20} aria-hidden="true" /></span>
      <ArrowUpRight className={styles.cardArrow} size={17} aria-hidden="true" />
      <h2>{tool.name}</h2>
      <span className={styles.toolMeta}>
        <span className={tool.networkNote ? styles.onlineDot : styles.localDot} aria-hidden="true" />
        {tool.networkNote ? "Uses the network" : "On your device"}
      </span>
      {tool.networkNote && <span className="sr-only">{tool.networkNote}</span>}
    </Link>
  );
}
