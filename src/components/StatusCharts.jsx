import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function StatusCharts({ data }) {
  // Compter les statuts
  const statusCount = {
    ok: data.filter(d => d.status.toLowerCase() === "ok").length,
    ko: data.filter(d => d.status.toLowerCase() === "ko").length,
    verif: data.filter(d => d.status.toLowerCase() === "en cours de vérification").length,
    traitement: data.filter(d => d.status.toLowerCase() === "traitement en cours").length,
  };

  const barData = {
    labels: ["OK", "KO", "Vérification", "Traitement"],
    datasets: [
      {
        label: "Nombre de statuts",
        data: [
          statusCount.ok,
          statusCount.ko,
          statusCount.verif,
          statusCount.traitement
        ],
        backgroundColor: ["#28a745", "#dc3545", "#ff9800", "#3b82f6"],
      }
    ]
  };

  const pieData = {
    labels: ["OK", "KO", "Vérification", "Traitement"],
    datasets: [
      {
        data: [
          statusCount.ok,
          statusCount.ko,
          statusCount.verif,
          statusCount.traitement
        ],
        backgroundColor: ["#28a745", "#dc3545", "#ff9800", "#3b82f6"],
        borderWidth: 0,
      }
    ]
  };

  return (
    <div style={{ display: "flex", gap: "30px", justifyContent: "center", marginBottom: "30px", flexWrap: "wrap" }}>
      <div style={{ width: "380px", background: "#181b20", padding: "20px", borderRadius: "14px" }}>
        <h3 style={{ color: "white", textAlign: "center" }}>Répartition des statuts</h3>
        <Pie data={pieData} />
      </div>

      <div style={{ width: "500px", background: "#181b20", padding: "20px", borderRadius: "14px" }}>
        <h3 style={{ color: "white", textAlign: "center" }}>Statuts (Total)</h3>
        <Bar data={barData} />
      </div>
    </div>
  );
}

export default StatusCharts;
