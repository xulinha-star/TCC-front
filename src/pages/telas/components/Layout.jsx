import { nav } from "../data.js";
import { Logo } from "./Logo.jsx";
import { UserAvatar } from "./ui.jsx";

export function Shell({ page, setPage, children, unread, user, onLogout }) {
  const titulo = page === "settings" ? "Configurações" : page === "help" ? "Ajuda" : nav.find((item) => item[0] === page)?.[2];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <nav>
          {nav.map(([id, icon, label]) => (
            <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>
              <span>{icon}</span>
              {label}
              {id === "alerts" && unread > 0 && <em>{unread}</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className={page === "help" ? "active" : ""} onClick={() => setPage("help")}><span>?</span>Ajuda</button>
          <button className={page === "settings" ? "active" : ""} onClick={() => setPage("settings")}><span>⚙</span>Configurações</button>
          <div className="profile">
            <UserAvatar user={user} />
            <div><strong>{user?.nome}</strong><small>{user?.email}</small></div>
            <button onClick={onLogout} title="Sair" aria-label="Sair">⎋</button>
          </div>
        </div>
      </aside>
      <main className="content">
        <header>
          <div>
            <button className="mobile-menu" aria-label="Abrir menu">☰</button>
            <p className="breadcrumb">MONI / {titulo}</p>
          </div>
          <div className="header-actions">
            <button className="bell" onClick={() => setPage("alerts")} aria-label="Ver alertas">
              ♧{unread > 0 && <b>{unread}</b>}
            </button>
            <button className="avatar-button" onClick={() => setPage("settings")} title="Meu perfil" aria-label="Meu perfil">
              <UserAvatar user={user} className="small" />
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
