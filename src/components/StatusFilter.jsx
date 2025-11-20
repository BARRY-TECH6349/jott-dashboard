const FILTERS = [
  { id: "tous", label: "Tous" },
  { id: "ok", label: "OK" },
  { id: "ko", label: "KO" },
  { id: "en cours de vérification", label: "En cours de vérification" },
  { id: "traitement en cours", label: "Traitement en cours" }
];

function StatusFilter({ currentFilter, onChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          className={
            "filter-button" +
            (currentFilter === f.id ? " filter-button--active" : "")
          }
          onClick={() => onChange(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
