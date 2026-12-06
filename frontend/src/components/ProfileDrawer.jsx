import { CalendarDays, Clock3, Languages, LogOut, Mail, X } from "lucide-react";
import SecurityPanel from "./SecurityPanel.jsx";

export default function ProfileDrawer({ user, moodCount, open, onClose, onLogout, loggingOut, onRefreshSession }) {
  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" })
    : "Recently";
  const language = user?.language === "hi" ? "Hindi" : "English";

  return (
    <>
      <button
        className={`scrim ${open ? "on" : ""}`}
        type="button"
        aria-label="Close profile"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <aside className={`drawer ${open ? "on" : ""}`} aria-label="Profile details" aria-hidden={!open}>
        <button className="ic x" type="button" onClick={onClose} aria-label="Close profile"><X /></button>
        <div className="avatar grad">{user?.name?.slice(0, 1).toUpperCase() || "M"}</div>
        <h3>{user?.name}</h3>
        <p className="drawer-email">{user?.email}</p>
        <div className="info">
          <div><span><Mail size={16} /> Email</span><strong>{user?.email}</strong></div>
          <div><span><Languages size={16} /> Music & quotes</span><strong>{language}</strong></div>
          <div><span><CalendarDays size={16} /> Member since</span><strong>{joined}</strong></div>
          <div><span><Clock3 size={16} /> Moods logged</span><strong>{moodCount}</strong></div>
        </div>
        <SecurityPanel onRefreshSession={onRefreshSession} />
        <button className="btn main drawer-logout" type="button" onClick={onLogout} disabled={loggingOut}>
          <LogOut size={17} /> {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </aside>
    </>
  );
}
