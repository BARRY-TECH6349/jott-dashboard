import { useState, useMemo } from "react";
import "./History.css";

function History({ onBack }) {
  const rawHistory = JSON.parse(localStorage.getItem("jott_history")) || {};
  const dates = Object.keys(rawHistory).sort().reverse(); // dernières dates en haut

  const [selectedDate, setSelectedDate] = useState(dates[0] || "");

  const items = selectedDate ? rawHistory[selectedDate] || [] : [];

  const stats = useMemo(() => {
    const base = { ok: 0, ko: 0, verification: 0, traitement: 0 };
    items.forEach((i) => {
      const key = (i.status || "").toLowerCase().trim();
      if (base[key] !== undefined) base[key] += 1;
    });
    return base;
  }, [items]);

  // Aucun historique encore
  if (dates.length === 0) {
    return (
      <div className="history-page">
        <button className="history-back" onClick={onBack}>
          ← Retour au dashboard
        </button>

        <div className="history-empty-card">
          <h1>📅 Historique des vérifications</h1>
          <p>
            Aucun historique enregistré pour le moment.
            <br />
            Fais une mise à jour via le panneau d’administration pour créer la
            première entrée.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      {/* Bouton retour */}
      <button className="history-back" onClick={onBack}>
        ← Retour au dashboard
      </button>

      <div className="history-header-card">
        <h1>📅 Historique des vérifications</h1>

        {/* Sélecteur de date */}
        <div className="history-date-select">
          <label>Choisir une date :</label>
          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          >
            {dates.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Résumé rapide pour la date */}
        <div className="history-stats">
          <div className="history-stat badge-ok">
            <span className="dot" /> {stats.ok} OK
          </div>
          <div className="history-stat badge-ko">
            <span className="dot" /> {stats.ko} KO
          </div>
          <div className="history-stat badge-verif">
            <span className="dot" /> {stats.verification} en vérification
          </div>
          <div className="history-stat badge-trait">
            <span className="dot" /> {stats.traitement} en traitement
          </div>
        </div>
      </div>

      {/* Liste des flux de la date sélectionnée */}
      <div className="history-list">
        {items.map((item) => (
          <div key={item.id} className="history-item">
            <div className="history-item-header">
              <div className="history-title">{item.title}</div>

              <span className={`history-status-pill status-${item.status}`}>
                {item.status === "ok" && "✅ OK"}
                {item.status === "ko" && "❌ KO"}
                {item.status === "verification" && "🔎 Vérification"}
                {item.status === "traitement" && "⚙️ Traitement"}
              </span>
            </div>

            {item.detail && (
              <p className="history-detail">
                <strong>Détail :</strong> {item.detail}
              </p>
            )}

            {item.zone && (
              <p className="history-zone">
                <strong>Zone :</strong> {item.zone}
              </p>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <p className="history-no-items">
            Aucun flux enregistré pour cette date.
          </p>
        )}
      </div>
    </div>
  );
}

export default History;
