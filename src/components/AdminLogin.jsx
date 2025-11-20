import { useState } from "react";

function AdminLogin({ onSuccess, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔐 Identifiants à personnaliser
    const validEmail = "admin@jott.com";
    const validPassword = "Jott2025!";

    if (email === validEmail && password === validPassword) {
      localStorage.setItem("jott_isAdmin", "true");
      onSuccess();
    } else {
      alert("Identifiants incorrects");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2>Accès administrateur</h2>
        <p>Veuillez saisir vos identifiants pour accéder à l’espace admin.</p>

        <form onSubmit={handleSubmit} className="modal-form">
          <input
            type="email"
            placeholder="Email admin"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Annuler
            </button>
            <button type="submit" className="btn-primary">
              Se connecter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
