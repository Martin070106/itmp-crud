import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const API = "/api";

export const IdLekerdezes = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [adat, setAdat] = useState(null);
  const [hiba, setHiba] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setHiba("");
        const res = await axios.get(`${API}/users/${id}`);
        setAdat(res.data);
      } catch (err) {
        console.log(err);
        setHiba(
          `Hiba a részletek lekérésénél (${err?.response?.status ?? "n/a"}): ${err?.message}`
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const torles = async () => {
    const ok = window.confirm("Biztosan törlöd ezt a felhasználót?");
    if (!ok) return;

    try {
      setDeleting(true);
      setHiba("");
      await axios.delete(`${API}/users/${id}`);
      navigate("/");
    } catch (err) {
      console.log(err);
      setHiba(
        `Nem sikerült törölni (${err?.response?.status ?? "n/a"}): ${
          err?.response?.data?.message ?? err?.message
        }`
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <div className="p-4">Betöltés...</div>;
  if (hiba) return <div className="p-4 text-danger">{hiba}</div>;
  if (!adat) return <div className="p-4">Nincs adat.</div>;

  return (
    <div className="container">
      <div className="row m-3 p-3 border">
        <h2>Felhasználó részletek</h2>

        <p>
          <strong>ID:</strong> {adat.id}
        </p>
        <p>
          <strong>Név:</strong> {adat.name}
        </p>
        <p>
          <strong>Email:</strong> {adat.email}
        </p>

        <div className="d-flex gap-2 flex-wrap mt-3">
          <Link className="btn btn-secondary bi-pencil-square" to={`/users/${adat.id}/edit`}>
            Módosítás
          </Link>

          <button className="btn btn-danger bi-trash3" onClick={torles} disabled={deleting}>
            {deleting ? "Törlés..." : "Törlés"}
          </button>

          <Link className="btn btn-warning" to="/">
            Vissza
          </Link>
        </div>
      </div>
    </div>
  );
};
