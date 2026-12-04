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
  const defaultDescription = "Masembe Group brings together real estate development and Grid Motors in Kampala, Uganda.";
  const siteUrl = "https://masembe.vercel.app";
  const brandName = siteName || (canonical?.startsWith("/property") ? "Masembe Real Estate" : canonical?.startsWith("/cars") ? "GRID MOTORS" : canonical?.startsWith("/initiatives/masembe-foundation") ? "Masembe Foundation" : "Masembe Group");
  const fullTitle = title ? title + " | " + brandName : brandName;
  const metaDescription = description || defaultDescription;
  const pageUrl = canonical ? siteUrl + canonical : siteUrl;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:title" content={ogTitle || fullTitle} />
      <meta property="og:description" content={ogDescription || metaDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={pageUrl} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle || fullTitle} />
      <meta name="twitter:description" content={ogDescription || metaDescription} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  );
};

export default SEO;
