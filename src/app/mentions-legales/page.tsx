export const metadata = { title: "Mentions légales — OpenHexa Immo" };

export default function MentionsLegalesPage() {
  return (
    <div className="detail">
      <h1>Mentions légales</h1>

      <h2>Éditeur et hébergement</h2>
      <p>
        OpenHexa est un projet personnel et non commercial, auto-hébergé par son éditeur. Son code est
        publié sous licence AGPL-3.0. Contact :{" "}
        <a href="https://github.com/OpenHexa-fr" rel="noreferrer">
          github.com/OpenHexa-fr
        </a>
        .
      </p>

      <h2>Sources des données</h2>
      <ul>
        <li>Demandes de valeurs foncières (DVF) — DGFiP, Licence Ouverte 2.0.</li>
        <li>Diagnostics de performance énergétique (DPE) — ADEME, Licence Ouverte 2.0.</li>
        <li>Adresses — Base Adresse Nationale, Licence Ouverte 2.0.</li>
        <li>Fond de carte — © les contributeurs d&apos;OpenStreetMap ; cadastre — © IGN.</li>
      </ul>
      <p>
        Ces données sont republiées telles quelles, avec des médianes calculées par OpenHexa. Elles
        peuvent contenir des erreurs ou dater de plusieurs mois et ne valent pas estimation d&apos;un
        bien.
      </p>

      <h2>Données personnelles</h2>
      <p>
        La réutilisation des données DVF ne doit pas permettre de ré-identifier les personnes (article
        R*112 A-3 du Livre des procédures fiscales) ni leur indexation par des moteurs de recherche :
        il est interdit de les utiliser à ces fins.
      </p>
      <p>
        Le site ne pose ni compte, ni cookie de suivi. Si vous utilisez « Autour de moi », votre
        position sert à la recherche et figure dans les journaux techniques du serveur. Les adresses
        saisies sont envoyées au service public de géocodage, et les fonds de carte sont chargés
        depuis OpenStreetMap, l&apos;IGN et OpenMapTiles.
      </p>
    </div>
  );
}
