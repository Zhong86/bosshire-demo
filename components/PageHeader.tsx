import Link from "next/link";
import { DOMAIN, IMG } from "@/lib/site";

export type Crumb = [name: string, href: string];

/** Dark photo band with title and breadcrumb, as on the live site's subpages. */
export default function PageHeader({
  title,
  crumbs,
  label,
  tags,
  children,
  minHeight,
}: {
  title: string;
  crumbs: Crumb[];
  label?: string;
  tags?: React.ReactNode;
  children?: React.ReactNode;
  minHeight?: number;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, href], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${DOMAIN}${href}`,
    })),
  };
  return (
    <div className="page-header" style={{ ["--header-img" as string]: `url('${IMG}/navbar4.JPG')`, minHeight }}>
      <div className="container">
        {label && <div className="header-label">{label}</div>}
        <h1>{title}</h1>
        {tags && <div className="head-tags">{tags}</div>}
        {children}
        {crumbs.length > 1 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              {crumbs.map(([name, href], i) =>
                i < crumbs.length - 1 ? (
                  <li key={href}><Link href={href}>{name}</Link></li>
                ) : (
                  <li key={href} aria-current="page">{name}</li>
                ),
              )}
            </ol>
          </nav>
        )}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
