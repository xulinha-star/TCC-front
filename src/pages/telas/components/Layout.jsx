import { nav } from "../data.js";
import { Logo } from "./Logo.jsx";
import { iniciais } from "../format.js";

export function Shell({ page, setPage, children, unread, user, onLogout }) {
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
          <button><span>?</span>Ajuda</button>
          <button><span>⚙</span>Configurações</button>
          <div className="profile">
            <div className="avatar">{iniciais(user?.nome)}</div>
            <div><strong>{user?.nome}</strong><small>{user?.email}</small></div>
            <button onClick={onLogout} title="Sair" aria-label="Sair">⎋</button>
          </div>
        </div>
      </aside>
      <main className="content">
        <header>
          <div>
            <button className="mobile-menu" aria-label="Abrir menu">☰</button>
            <p className="breadcrumb">MONI / {nav.find((item) => item[0] === page)?.[2]}</p>
          </div>
          <div className="header-actions">
            <button className="bell" onClick={() => setPage("alerts")} aria-label="Ver alertas">
              ♧{unread > 0 && <b>{unread}</b>}
            </button>
            <div className="avatar small">{iniciais(user?.nome)}</div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
