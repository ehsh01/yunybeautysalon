import { Helmet } from "react-helmet-async";
import { useLocation } from "wouter";
import { useLanguage } from "@/lib/language-context";

export const SITE_URL = "https://yunybeautysalon.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg`;

interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  type?: string;
  /** Breadcrumb trail (excluding Home) for inner pages, e.g. [{ name: "Services", path: "/services" }] */
  breadcrumbs?: { name: string; path: string }[];
}

/** "/services/" -> "/services", "" -> "/" */
export function normalizePath(path: string): string {
  const p = (path || "/").split(/[?#]/)[0];
  if (p.length > 1 && p.endsWith("/")) return p.replace(/\/+$/, "") || "/";
  return p || "/";
}

/** Public URL for a route; directories are served with a trailing slash on GitHub Pages. */
export function urlFor(path: string): string {
  const p = normalizePath(path);
  return p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}/`;
}

export function SEO({ title, description, image, type = "website", breadcrumbs }: SEOProps) {
  const [rawLocation] = useLocation();
  const { language } = useLanguage();
  const location = normalizePath(rawLocation);

  const enPath = language === "es" ? (location.replace(/^\/es/, "") || "/") : location;
  const esPath = enPath === "/" ? "/es" : `/es${enPath}`;
  const canonicalUrl = urlFor(language === "es" ? esPath : enPath);
  const ogImage = image && /^https?:\/\//.test(image) ? image : DEFAULT_OG_IMAGE;

  const homePath = language === "es" ? "/es" : "/";
  const breadcrumbLd =
    breadcrumbs && breadcrumbs.length
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "YUNY Beauty Salon", item: urlFor(homePath) },
            ...breadcrumbs.map((b, i) => ({
              "@type": "ListItem",
              position: i + 2,
              name: b.name,
              item: urlFor(b.path),
            })),
          ],
        }
      : null;

  return (
    <Helmet>
      <html lang={language} />
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={canonicalUrl} />

      <link rel="alternate" hrefLang="en" href={urlFor(enPath)} />
      <link rel="alternate" hrefLang="es" href={urlFor(esPath)} />
      <link rel="alternate" hrefLang="x-default" href={urlFor(enPath)} />

      <meta property="og:site_name" content="YUNY Beauty Salon" />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={language === "es" ? "es_US" : "en_US"} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />

      {breadcrumbLd && <script type="application/ld+json">{JSON.stringify(breadcrumbLd)}</script>}
    </Helmet>
  );
}
