import { notFound } from "next/navigation";

import { DPEBadge } from "@/components/DPEBadge";
import { Map } from "@/components/Map";
import { getDVFByMutation } from "@/lib/api";

interface BienPageProps {
  params: Promise<{ id: string }>;
}

export default async function BienPage({ params }: BienPageProps) {
  const { id } = await params;
  const lots = await getDVFByMutation(id);

  if (lots.length === 0) {
    notFound();
  }

  const markers = lots
    .map((lot, index) => ({ lot, index }))
    .filter(({ lot }) => lot.location !== null)
    .map(({ lot, index }) => ({
      id: `${lot.id_mutation}-${index}`,
      lat: lot.location!.lat,
      lon: lot.location!.lon,
      label: `${lot.commune} — ${lot.valeur_fonciere.toLocaleString("fr-FR")} €`,
    }));

  const [first] = lots;
  // DVF répète le prix de la vente sur chaque lot : on ne l'affiche qu'une fois,
  // sauf si la mutation réunit plusieurs dispositions aux prix distincts.
  const prixUnique = lots.every((lot) => lot.valeur_fonciere === first.valeur_fonciere);

  return (
    <div className="detail">
      <div className="detail__sticky-header">
        <h1>Mutation {id}</h1>
      </div>
      <div className="detail__lots-header">
        <p className="result-item__meta">
          {first.commune} ({first.code_postal}) ·{" "}
          {new Date(first.date_mutation).toLocaleDateString("fr-FR")}
        </p>
        {prixUnique && (
          <p className="result-item__title">
            {first.valeur_fonciere.toLocaleString("fr-FR")} € pour l&apos;ensemble de la vente
          </p>
        )}
        <p className="result-item__meta">
          {lots.length} lot{lots.length > 1 ? "s" : ""} dans cette mutation
        </p>
      </div>
      <div className="detail__map">
        <Map markers={markers} />
      </div>
      <div className="detail__card">
        {lots.map((lot, index) => (
          <div className="lot-row" key={`${lot.id_mutation}-${index}`}>
            <span className="lot-row__label">
              {lot.type_local ?? "Bien"}
              {lot.surface_reelle_bati !== null ? ` · ${lot.surface_reelle_bati} m²` : ""}
              {" "}
              <DPEBadge
                  etiquette={lot.etiquette_dpe}
                  typeLocal={lot.type_local}
                  apresVente={lot.etiquette_dpe_apres_vente}
                />
            </span>
            {!prixUnique && (
              <span className="lot-row__value">
                {lot.valeur_fonciere.toLocaleString("fr-FR")} €
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
