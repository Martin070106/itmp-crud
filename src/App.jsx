import { Routes, Route, NavLink } from "react-router-dom";
import { OsszesLekerdezes } from "./pages/List";
import { UjLetrehozas } from "./pages/New";
import { IdLekerdezes } from "./pages/Single";
import { Modositas } from "./pages/Mod";

import "./App.css";

export default function App() {
  return (
    <>
      <h1>ITMP Feladat</h1>

      <nav className="d-flex gap-4 p-3 fs-3">
        <NavLink to="/" className="nav-link">
          Felhasználók
        </NavLink>
        <NavLink to="/users/new" className="nav-link">
          Új user
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/users/new" element={<New />} />
        <Route path="/users/:id" element={<Single />} />
        <Route path="/users/:id/edit" element={<Mod />} />
        <Route path="*" element={<div className="p-4">Nincs ilyen oldal.</div>} />
      </Routes>
    </>
  );
}