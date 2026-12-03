import { useFirestoreDoc } from "../../hooks/useFirestore";

export default function HomeCMSProbe() {
  const { data } = useFirestoreDoc<Record<string, unknown>>("content", "homepage");
  return <span className="sr-only" aria-hidden="true" data-cms-state={data ? "loaded" : "fallback"} />;
}
