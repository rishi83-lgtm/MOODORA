import { Clock3, Heart, House, LogOut, Menu, Music2, UserRound, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ onNavigate, onLogout, onProfile, loggingOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = (section) => {
    setMenuOpen(false);
    onNavigate(section);
  };

  return (
    <nav className="top-nav">
      <a className="logo" href="#home" onClick={(event) => { event.preventDefault(); navigate("home"); }}>
        <b className="grad"><Music2 size={19} /></b>
        <span>Moodora</span>
      </a>
      <button
        className="burger"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <div className={`links ${menuOpen ? "open" : ""}`}>
        <button type="button" onClick={() => navigate("home")}><House size={16} /> Home</button>
        <button type="button" onClick={() => navigate("favorites")}><Heart size={16} /> My Favorites</button>
        <button type="button" onClick={() => navigate("history")}><Clock3 size={16} /> Mood History</button>
        <button type="button" onClick={() => { setMenuOpen(false); onProfile(); }}><UserRound size={16} /> Profile</button>
        <button className="btn ghost nav-logout" type="button" onClick={onLogout} disabled={loggingOut}>
          <LogOut size={16} /> {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </nav>
  );
}
