import { useState } from "react";
import "./PriceComparison.css";

// 🔹 FAKE DATA POUR L'INSTANT (mock)
// Tu pourras plus tard la remplacer par une API ou un backend.
const MOCK_DATA = [
  {
    id: 1,
    jottProduct: "Doudoune légère homme",
    ourPrice: 149,
    competitorBrand: "Uniqlo",
    competitorProduct: "Ultra Light Down",
    competitorPrice: 79,
    url: "https://www.uniqlo.com/",
  },
  {
    id: 2,
    jottProduct: "Parka longue femme",
    ourPrice: 249,
    competitorBrand: "Superdry",
    competitorProduct: "Everest Parka",
    competitorPrice: 199,
    url: "https://www.superdry.com/",
  },
  {
    id: 3,
    jottProduct: "Doudoune sans manches",
    ourPrice: 129,
    competitorBrand: "The North Face",
    competitorProduct: "Nuptse Vest",
    competitorPrice: 220,
    url: "https://www.thenorthface.com/",
  },
];

function PriceComparison({ onBack }) {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("toutes");

  const brands = [
    "toutes",
    ...Array.from(new Set(MOCK_DATA.map((d) => d.competitorBrand))),
  ];

  const filtered = MOCK_DATA.filter((row) => {
    const matchSearch =
      row.jottProduct.toLowerCase().includes(search.toLowerCase()) ||
      row.competitorProduct.toLowerCase().includes(search.toLowerCase());

    const matchBrand =
      selectedBrand === "toutes" || row.competitorBrand === selectedBrand;

    return matchSearch && matchBrand;
  });

  return (
    <div className="prices-page">
      {/* Bouton retour */}
      <button className="prices-back" onClick={onBack}>
        ← Retour au dashboard
      </button>

      <div className="prices-card">
        <h1>💰 Comparateur de prix concurrents</h1>
        <p className="prices-subtitle">
          Visualise rapidement la position tarifaire de JOTT par rapport aux
          principales marques concurrentes.
        </p>

        {/* Zone de filtres */}
        <div className="prices-filters">
          <div className="filter-block">
            <label>Recherche produit :</label>
            <input
              type="text"
              placeholder="Ex : doudoune, parka, sans manches..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-block">
            <label>Marque concurrente :</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === "toutes" ? "Toutes les marques" : b}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tableau comparatif */}
        <div className="prices-table-wrapper">
          <table className="prices-table">
            <thead>
              <tr>
                <th>Produit JOTT</th>
                <th>Prix JOTT</th>
                <th>Marque concurrente</th>
                <th>Produit concurrent</th>
                <th>Prix concurrent</th>
                <th>Écart</th>
                <th>Lien</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const diff = row.competitorPrice - row.ourPrice;
                const isCheaper = row.competitorPrice < row.ourPrice;

                return (
                  <tr key={row.id}>
                    <td>{row.jottProduct}</td>
                    <td>{row.ourPrice.toFixed(2)} €</td>
                    <td>{row.competitorBrand}</td>
                    <td>{row.competitorProduct}</td>
                    <td>{row.competitorPrice.toFixed(2)} €</td>
                    <td className={isCheaper ? "diff-red" : "diff-green"}>
                      {diff > 0 && `+${diff.toFixed(2)} €`}
                      {diff < 0 && `${diff.toFixed(2)} €`}
                      {diff === 0 && "0 €"}
                    </td>
                    <td>
                      <a href={row.url} target="_blank" rel="noreferrer">
                        Voir
                      </a>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="no-results">
                    Aucun résultat pour ces critères.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="prices-hint">
          ⚠ Données de démonstration (mock). Ensuite, on branchera ça à une API
          ou à un script Python pour récupérer les vrais prix.
        </p>
      </div>
    </div>
  );
}

export default PriceComparison;