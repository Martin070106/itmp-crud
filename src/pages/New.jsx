import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API = "/api";

export const UjLetrehozas = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [hiba, setHiba] = useState("");
  const [uzenet, setUzenet] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const mentes = async (e) => {
    e.preventDefault();
    setHiba("");
    setUzenet("");

    try {
      setSaving(true);

      const payload = { name, email };

      const res = await axios.post(`${API}/users`, payload);

      setUzenet("Sikeres létrehozás!");

      // Ha a backend visszaadja az új rekordot id-val:
      const newId = res.data?.id;
      if (newId) {
        navigate(`/users/${newId}`);
      } else {
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      setHiba(
        `Nem sikerült létrehozni (${err?.response?.status ?? "n/a"}): ${
          err?.response?.data?.message ?? err?.message
        }`
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <div className="row m-3 p-3 border">
        <h2>Új felhasználó</h2>

        <form onSubmit={mentes}>
          <div className="mb-2">
            <label className="form-label">Név</label>
            <input
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="email"
            />
          </div>

          <button className="btn btn-success" type="submit" disabled={saving}>
            {saving ? "Mentés..." : "Létrehozás"}
          </button>
          &nbsp;&nbsp;&nbsp;
          <Link to="/" className="btn btn-warning">
            Vissza
          </Link>
        </form>

        {uzenet && <div className="alert alert-success mt-3">{uzenet}</div>}
        {hiba && <div className="alert alert-danger mt-3">{hiba}</div>}
      </div>
    </div>
  );
};
