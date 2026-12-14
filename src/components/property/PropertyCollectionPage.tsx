import { Link } from "react-router-dom";
import SEO from "../SEO";
import MediaGallery from "../MediaGallery";
import { properties } from "../../data/properties";

interface PropertyCollectionPageProps {
  collectionId: string;
  title: string;
  description: string;
  canonical: string;
}

export default function PropertyCollectionPage({ collectionId, title, description, canonical }: PropertyCollectionPageProps) {
  const collection = properties.find((property) => property.id === collectionId);
  if (!collection) return <main className="property-collection-page"><h1>Collection unavailable</h1><Link to="/property/projects">Back to projects</Link></main>;

  const whatsappMessage = encodeURIComponent(`Hello Masembe Real Estate, I would like to enquire about ${collection.name}.`);\n  const gallery = collection.gallery?.length ? collection.gallery : [collection.image];

  return (
    <main className="property-collection-page">
      <SEO title={`${title} | Masembe Real Estate`} description={description} canonical={canonical} ogImage={collection.image} />
      <section className="property-collection-heading">
        <Link to="/property/projects" className="property-back-link">Back to all projects</Link>
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Real Estate · {collection.type}</p>
        <div className="property-collection-title-row">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <section className="property-collection-content">
        <div className="property-collection-gallery">
          <MediaGallery images={gallery} alt={collection.name} />
        </div>
        <aside className="property-collection-facts">
          <p className="vertical-eyebrow">Details to consider</p>
          <h2>{collection.name}</h2>
          <dl>
            <div><dt>Location</dt><dd>{collection.location}</dd></div>
            <div><dt>Category</dt><dd>{collection.type}</dd></div>\n            <div><dt>Price indication</dt><dd>{collection.price}</dd></div>
            <div><dt>Area</dt><dd>{collection.area}</dd></div>
            <div><dt>Status</dt><dd>{collection.completionDate}</dd></div>
            {collection.bedrooms > 0 && <div><dt>Bedrooms</dt><dd>{collection.bedrooms}</dd></div>}
          </dl>
          <p className="property-collection-disclaimer">Use this collection as a starting point. Confirm current availability, specifications, project stage and any details relevant to your plans with the Masembe team.</p>
          <a className="vertical-button vertical-button-dark" href={`https://wa.me/256750508658?text=${whatsappMessage}`} target="_blank" rel="noreferrer">Ask about this collection</a>
        </aside>
      </section>
    </main>
  );
}
