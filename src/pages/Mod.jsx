import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const API = "/api";

export const Modositas = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hiba, setHiba] = useState("");
  const [uzenet, setUzenet] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setHiba("");

        const res = await axios.get(`${API}/users/${id}`);
        setName(res.data?.name ?? "");
        setEmail(res.data?.email ?? "");
      } catch (err) {
        console.log(err);
        setHiba(
          `Nem sikerült betölteni (${err?.response?.status ?? "n/a"}): ${err?.message}`
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const mentes = async (e) => {
    e.preventDefault();
    setHiba("");
    setUzenet("");

    try {
      setSaving(true);

      const payload = {
        id,   // Swagger szerint string GUID
        name,
        email,
      };

      await axios.put(`${API}/users/${id}`, payload);

      setUzenet("Sikeres mentés!");
      setTimeout(() => navigate(`/users/${id}`), 600);
    } catch (err) {
      console.log(err);
      setHiba(
        `Nem sikerült menteni (${err?.response?.status ?? "n/a"}): ${
          err?.response?.data?.message ?? err?.message
        }`
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-4">Betöltés...</div>;
  if (hiba) return <div className="p-4 text-danger">{hiba}</div>;

  return (
    <div className="container">
      <div className="row m-3 p-3 border">
        <h2>Felhasználó módosítása</h2>
        <p className="text-muted">ID: {id}</p>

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
            {saving ? "Mentés..." : "Mentés"}
          </button>
          &nbsp;&nbsp;&nbsp;
          <Link to={`/users/${id}`} className="btn btn-secondary">
            Vissza a részletekhez
          </Link>
          &nbsp;&nbsp;&nbsp;
          <Link to="/" className="btn btn-warning">
            Főoldal
          </Link>
        </form>

        {uzenet && <div className="alert alert-success mt-3">{uzenet}</div>}
        {hiba && <div className="alert alert-danger mt-3">{hiba}</div>}
      </div>
    </div>
  );
};
