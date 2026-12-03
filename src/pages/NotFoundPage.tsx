import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <SEO title="Page not found | Masembe Group" description="The page you are looking for could not be found." />
      <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Group · 404</p>
      <h1>Not all roads<br /><span>lead here.</span></h1>
      <p>The page may have moved or the address may be incorrect. Choose a destination below.</p>
      <div className="not-found-links">
        <Link to="/">Masembe Group</Link>
        <Link to="/property">Real Estate</Link>
        <Link to="/cars">Grid Motors</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </main>
  );
}
