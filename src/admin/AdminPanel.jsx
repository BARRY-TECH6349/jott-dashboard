import { useState } from "react";
import "./Admin.css";

function AdminPanel({ onBack, items, setItems }) {

  // Liste de flux proposés
  const fluxOptions = [
    "Factures e-Commerce générées",
    "Avoirs e-Commerce générés",
    "Commandes de réassort Nextail",
    "Fastmag — Comptabilité FR",
    "Fastmag — Comptabilité SW",
    "Fastmag — Comptabilité TDP",
    "Ventes Affiliés (Ticket Fastmag + EDI)",
    "Stock BC vs Copilot"
  ];

  // Local copy of items
  const [localItems, setLocalItems] = useState([...items]);

  // Ajouter un flux vide
  const addFlux = () => {
    setLocalItems([
      ...localItems,
      { id: Date.now(), title: "", status: "ok", detail: "" }
    ]);
  };

  // Modifier un flux
  const updateItem = (index, field, value) => {
    const updated = [...localItems];
    updated[index][field] = value;
    setLocalItems(updated);
  };

  // Supprimer un flux
  const deleteItem = (index) => {
    const updated = [...localItems];
    updated.splice(index, 1);
    setLocalItems(updated);
  };

  // Enregistrer
  const saveChanges = () => {
    setItems(localItems);
  };

  return (
    <div className="admin-page">
      <button className="back-button" onClick={onBack}>
        ← Retour au Dashboard
      </button>

      <div className="admin-container">
        <h1>🛠 Panneau d'administration</h1>
        <p>Modifie les statuts ci-dessous puis clique sur enregistrer.</p>

        <button className="add-button" onClick={addFlux}>
          ➕ Ajouter un flux
        </button>

        {localItems.map((item, index) => (
          <div key={item.id} className="admin-item">
            
            {/* Sélecteur de nom de flux */}
            <select
              className="admin-select-title"
              value={item.title}
              onChange={(e) => updateItem(index, "title", e.target.value)}
            >
              <option value="">-- Choisir un flux --</option>
              {fluxOptions.map((flux, idx) => (
                <option key={idx} value={flux}>{flux}</option>
              ))}
            </select>

            {/* Statut */}
            <select
              className={`admin-status admin-status--${item.status}`}
              value={item.status}
              onChange={(e) => updateItem(index, "status", e.target.value)}
            >
              <option value="ok">🟢 OK</option>
              <option value="verification">🟠 Vérification</option>
              <option value="traitement">🔵 Traitement</option>
              <option value="ko">🔴 KO</option>
            </select>

            {/* Champ détail */}
            <input
              type="text"
              className="admin-detail"
              placeholder="Détail (facultatif)"
              value={item.detail || ""}
              onChange={(e) => updateItem(index, "detail", e.target.value)}
            />

            {/* Supprimer */}
            <button className="delete-button" onClick={() => deleteItem(index)}>
              🗑 Supprimer
            </button>
          </div>
        ))}

        {/* Enregistrer */}
        <button className="admin-save" onClick={saveChanges}>
          💾 Enregistrer les modifications
        </button>
      </div>
    </div>
  );
}

export default AdminPanel;
