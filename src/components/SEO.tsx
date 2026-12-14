import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  siteName?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

const SITE_URL = "https://masembe.vercel.app";

function absoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? "" : "/"}${encodeURI(value)}`;
}

const SEO = ({
  title,
  siteName,
  description,
  canonical,
  ogType = "website",
  ogTitle,
  ogDescription,
  ogImage,
}: SEOProps) => {
  const defaultDescription = "Masembe Group brings together Masembe Real Estate, GRID MOTORS and Masembe Foundation in Kampala, Uganda.";
  const brandName = siteName || (canonical?.startsWith("/property") ? "Masembe Real Estate" : canonical?.startsWith("/cars") ? "GRID MOTORS" : canonical?.startsWith("/initiatives/masembe-foundation") ? "Masembe Foundation" : "Masembe Group");
  const titleAlreadyNamesBrand = Boolean(title && title.toLowerCase().includes(brandName.toLowerCase()));
  const fullTitle = title ? (titleAlreadyNamesBrand ? title : `${title} | ${brandName}`) : brandName;
  const metaDescription = description || defaultDescription;
  const normalizedPath = canonical ? (canonical.startsWith("/") ? canonical : `/${canonical}`) : "/";
  const pageUrl = absoluteUrl(normalizedPath);
  const imageUrl = ogImage ? absoluteUrl(ogImage) : absoluteUrl("/assets/new_re/MASEMBE-RE_logo.jpg");

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:site_name" content={brandName} />
      <meta property="og:title" content={ogTitle || fullTitle} />
      <meta property="og:description" content={ogDescription || metaDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="en_UG" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle || fullTitle} />
      <meta name="twitter:description" content={ogDescription || metaDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

export default SEO;
