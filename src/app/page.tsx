import Link from "next/link";
import { Suspense } from "react";

import { NearbyPreview } from "@/components/NearbyPreview";
import { SearchBar } from "@/components/SearchBar";

export default function HomePage() {
  return (
    <section className="hero">
      <h1 className="hero__title">Recherchez un bien immobilier</h1>
      <p className="hero__subtitle">
        Ventes immobilières (DVF) et diagnostics de performance énergétique (DPE), à partir
        des données ouvertes du gouvernement français.
      </p>
      <Suspense fallback={null}>
        <SearchBar />
      </Suspense>
      <Link href="/carte" className="hero__link">
        Voir la carte des prix
      </Link>
      <Link href="/mentions-legales" className="hero__link">
        Mentions légales
      </Link>
      <NearbyPreview />
    </section>
  );
}
