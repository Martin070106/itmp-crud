import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "/api";

export const OsszesLekerdezes = () => {
  const [lista, setLista] = useState([]);
  const [hiba, setHiba] = useState("");
  const [loading, setLoading] = useState(true);

  const betoltes = async () => {
    try {
      setLoading(true);
      setHiba("");
      const res = await axios.get(`${API}/users`);
      setLista(res.data);
    } catch (err) {
      console.log(err);
      setHiba(
        `Hiba a felhasználók lekérésénél (${err?.response?.status ?? "n/a"}): ${
          err?.message
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    betoltes();
  }, []);

  if (loading) return <div className="p-4">Betöltés...</div>;
  if (hiba) return <div className="p-4 text-danger">{hiba}</div>;

  return (
    <div className="container">
      <div className="row m-3 p-3 border">
        <h2>Felhasználók</h2>

        {lista.length === 0 ? (
          <div>Nincs megjeleníthető felhasználó.</div>
        ) : (
          <ul>
            {lista.map((u) => (
              <li key={u.id} style={{ marginBottom: 12 }}>
                <strong>{u.name}</strong> — {u.email}
                <br />
                <Link className="btn btn-sm btn-outline-primary mt-2 bi-eye" to={`/users/${u.id}`}>
                  Részletek
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-3">
          <button className="btn btn-outline-dark" onClick={betoltes}>
            Frissítés
          </button>
        </div>
      </div>
    </div>
  );
};
