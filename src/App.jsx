import { useState, useEffect } from "react";
import "./App.css";

import StatusCard from "./components/StatusCard";
import StatusFilter from "./components/StatusFilter";
import rawDailyData from "./data/daily.json";
import StatusCharts from "./components/StatusCharts";

import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./admin/AdminPanel";
import History from "./history/History.jsx";
import PriceComparison from "./prices/PriceComparison.jsx";  // ✅ déjà importé


function App() {
  const [filter, setFilter] = useState("tous");

  // ------------------------------------------------
  // 🔥 FIX : RECHARGER LES DONNÉES PAR DÉFAUT
  // ------------------------------------------------
  let items = rawDailyData.items; // JSON par défaut

  const storedItems = JSON.parse(localStorage.getItem("jott_daily_items"));
  if (storedItems && Array.isArray(storedItems) && storedItems.length > 0) {
    items = storedItems; // LocalStorage seulement si non vide
  }

  // ------------------------------------------------
  // DATE AUTO
  // ------------------------------------------------
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setSelectedDate(today);
  }, []);

  // ------------------------------------------------
  // MODE ADMIN
  // ------------------------------------------------
  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem("jott_isAdmin") === "true"
  );
  const [showLogin, setShowLogin] = useState(false);

  const [pageAdmin, setPageAdmin] = useState(false);
  const [pageHistory, setPageHistory] = useState(false);

  // 👉 NOUVEAU : PAGE COMPARATEUR DE PRIX
  const [pagePrices, setPagePrices] = useState(false);

  const handleAdminLoginSuccess = () => {
    setIsAdmin(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("jott_isAdmin");
    setIsAdmin(false);
    setPageAdmin(false);
    setPageHistory(false);
    setPagePrices(false);
  };

  // ------------------------------------------------
  // RÉSUMÉ GLOBAL
  // ------------------------------------------------
  const totalOK = items.filter((i) => i.status === "ok").length;
  const totalKO = items.filter((i) => i.status === "ko").length;
  const totalVerif = items.filter((i) => i.status === "verification").length;
  const totalTrait = items.filter((i) => i.status === "traitement").length;

  let estimation = "Aucune anomalie détectée";
  if (totalKO > 0) estimation = "~2h (KO détectés)";
  else if (totalVerif > 0) estimation = "~45 min (Vérifications)";
  else if (totalTrait > 0) estimation = "~20 min (Traitements en cours)";

  // ------------------------------------------------
  // FILTRAGE
  // ------------------------------------------------
  const filteredItems = items.filter((item) => {
    if (filter === "tous") return true;
    return item.status?.toLowerCase().trim() === filter;
  });

  // ------------------------------------------------
  // PAGE ADMIN (🟢 OK)
  // ------------------------------------------------
  if (pageAdmin) {
    return (
      <AdminPanel
        onBack={() => setPageAdmin(false)}
        items={items}
        setItems={(updatedItems) => {

          if (updatedItems.length > 0) {
            localStorage.setItem("jott_daily_items", JSON.stringify(updatedItems));
          }

          const today = new Date().toISOString().split("T")[0];
          const history = JSON.parse(localStorage.getItem("jott_history")) || {};

          history[today] = updatedItems;
          localStorage.setItem("jott_history", JSON.stringify(history));

          window.location.reload();
        }}
      />
    );
  }

  // ------------------------------------------------
  // PAGE HISTORIQUE (🟢 OK)
  // ------------------------------------------------
  if (pageHistory) {
    return <History onBack={() => setPageHistory(false)} />;
  }

  // ------------------------------------------------
  // PAGE COMPARATEUR DE PRIX (🆕)
  // ------------------------------------------------
  if (pagePrices) {
    return <PriceComparison onBack={() => setPagePrices(false)} />;
  }

  // ------------------------------------------------
  // DASHBOARD PUBLIC (🟢 OK)
  // ------------------------------------------------
  return (
    <div className="app-root">

      <header className="header">
        <h1>JOTT IT — Daily Monitoring Dashboard</h1>
        <p>Suivi des flux e-Commerce, Nextail, Fastmag, Affiliés, Stocks BC/Copilot</p>

        <div className="date-picker-container">
          <label>Date :</label>
          <input
            type="date"
            className="date-picker"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="admin-controls">
          {!isAdmin ? (
            <button className="admin-button" onClick={() => setShowLogin(true)}>
              Accès administrateur
            </button>
          ) : (
            <div className="admin-actions">
              <button
                className="admin-button admin-button--return"
                onClick={() => setPageAdmin(true)}
              >
                🛠 Administration
              </button>

              <button
                className="admin-button admin-button--history"
                onClick={() => setPageHistory(true)}
              >
                📅 Historique
              </button>

              <button
                className="admin-button admin-button--active"
                onClick={handleLogout}
              >
                Déconnexion admin
              </button>
            </div>
          )}
        </div>

        {/* 🔥 Nouveau bouton accessible à tout le monde */}
        <div style={{ marginTop: "12px" }}>
          <button
            className="admin-button"
            onClick={() => setPagePrices(true)}
          >
            💰 Comparateur de prix concurrents
          </button>
        </div>

      </header>

      {showLogin && !isAdmin && (
        <AdminLogin
          onSuccess={handleAdminLoginSuccess}
          onClose={() => setShowLogin(false)}
        />
      )}

      <main className="content">
        <div className="daily-summary">
          <h3>📊 Résumé du jour</h3>

          <p><strong>{totalOK}</strong> flux <span className="ok">OK</span></p>
          <p><strong>{totalVerif}</strong> flux <span className="verif">en vérification</span></p>
          <p><strong>{totalTrait}</strong> flux <span className="trait">en traitement</span></p>
          <p><strong>{totalKO}</strong> flux <span className="ko">KO</span></p>

          <p className="estimation">
            ⏱ Temps estimé de régularisation : <strong>{estimation}</strong>
          </p>
        </div>

        <h2>Filtrer par statut</h2>
        <StatusFilter currentFilter={filter} onChange={setFilter} />

        <div className="grid-layout">
          <section className="cards">
            {filteredItems.map((item) => (
              <StatusCard key={item.id} item={item} />
            ))}
          </section>

          <aside className="charts-column">
            <StatusCharts data={filteredItems} />
          </aside>
        </div>
      </main>

      <footer className="footer">
        <small>Dashboard interne JOTT IT — version 1.0</small>
      </footer>
    </div>
  );
}

export default App;
