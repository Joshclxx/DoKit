import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getKitBySlug, getKitTools, kits } from "@/lib/kits";
import { getCategoryPresentation, WorkbenchToolCard } from "@/app/components/workbench-categories";
import { WorkbenchLayout } from "@/app/components/workbench-layout";
import styles from "@/app/components/workbench.module.css";

export function generateStaticParams() {
  return kits.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata(props: PageProps<"/kits/[slug]">) {
  const { slug } = await props.params;
  const kit = getKitBySlug(slug);
  if (!kit) return { title: "Category Not Found" };
  return { title: kit.name, description: getCategoryPresentation(kit).description };
}

export default async function KitPage(props: PageProps<"/kits/[slug]">) {
  const { slug } = await props.params;
  const kit = getKitBySlug(slug);
  if (!kit) notFound();

  const kitTools = getKitTools(kit);
  const { icon: Icon } = getCategoryPresentation(kit);

  return (
    <WorkbenchLayout>
      <main id="main" className={styles.categoryMain} tabIndex={-1}>
        <section className={styles.categorySection} aria-labelledby="category-page-heading">
          <Link className={styles.categoryBack} href="/"><ArrowLeft size={16} aria-hidden="true" />Back to home</Link>
          <header className={styles.categoryPageHeader}>
            <div className={styles.categoryPageTitle}>
              <span className={styles.toolIcon}><Icon size={22} aria-hidden="true" /></span>
              <h1 id="category-page-heading">{kit.name}</h1>
            </div>
            <span className={styles.catalogCount}>{kitTools.length} tools</span>
          </header>
          <div className={styles.toolGrid}>
            {kitTools.map((tool) => <WorkbenchToolCard key={tool.slug} tool={tool} />)}
          </div>
        </section>
      </main>
    </WorkbenchLayout>
  );
}
