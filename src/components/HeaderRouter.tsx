import { useLocation } from "react-router-dom";
import GlobalHeader from "./GlobalHeader";
import SiteHeader from "./SiteHeader";

export default function HeaderRouter() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin")) return null;
  const isDivision = pathname.startsWith("/property") || pathname.startsWith("/cars") || pathname.startsWith("/initiatives");
  return isDivision ? <SiteHeader /> : <GlobalHeader />;
}