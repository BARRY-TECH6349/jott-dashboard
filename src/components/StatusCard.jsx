function getStatusStyle(status) {
  const s = status?.toLowerCase().trim();

  if (s === "ok") {
    return {
      label: "🟢 OK",
      bg: "#e6ffed",
      border: "#28a745",
      text: "#155724"
    };
  }

  if (s === "ko") {
    return {
      label: "🔴 KO",
      bg: "#ffe6e6",
      border: "#dc3545",
      text: "#721c24"
    };
  }

  if (s === "en cours de vérification") {
    return {
      label: "🟠 En cours de vérification",
      bg: "#fff3cd",
      border: "#ff9800",
      text: "#8a6d3b"
    };
  }

  if (s === "traitement en cours") {
    return {
      label: "🔵 Traitement en cours",
      bg: "#e3f2fd",
      border: "#2196f3",
      text: "#0d47a1"
    };
  }

  return {
    label: status || "N/A",
    bg: "#f0f0f0",
    border: "#999",
    text: "#333"
  };
}

function StatusCard({ item }) {
  const style = getStatusStyle(item.status);

  return (
    <div
      style={{
        border: `1px solid ${style.border}`,
        backgroundColor: style.bg,
        borderRadius: "10px",
        padding: "14px 16px",
        marginBottom: "12px",
        display: "flex",
        flexDirection: "column",
        gap: "6px"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <strong>{item.label}</strong>
        <span style={{ fontWeight: 700, color: style.text }}>{style.label}</span>
      </div>

      {item.detail && (
        <p style={{ margin: 0, fontSize: "0.9rem", color: "#444" }}>
          {item.detail}
        </p>
      )}
    </div>
  );
}

export default StatusCard;
