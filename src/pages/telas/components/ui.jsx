import { iniciais } from "../format.js";

export function PageTitle({ title, subtitle, action }) {
  return (
    <div className="page-title">
      <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }) {
  return <section className={`card ${className}`}>{children}</section>;
}

export function Badge({ children, kind = "neutral" }) {
  return <span className={`badge ${kind}`}>{children}</span>;
}

export function ElderAvatar({ elder, large = false }) {
  const temFoto = elder?.foto && !elder.foto.endsWith("sem-foto.svg");
  return (
    <div className={`elder-photo ${large ? "large" : ""}`} style={temFoto ? { overflow: "hidden" } : undefined}>
      {temFoto ? <img src={elder.foto} alt={elder.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : iniciais(elder?.nome)}
    </div>
  );
}

// Mostra "carregando" ou a mensagem de erro de uma chamada da API
export function Status({ loading, error, onRetry }) {
  if (error) {
    return (
      <Card className="empty">
        <span>!</span><h2>Algo deu errado</h2><p>{error}</p>
        {onRetry && <button className="outline" onClick={onRetry}>Tentar novamente</button>}
      </Card>
    );
  }
  if (loading) return <p className="muted">Carregando...</p>;
  return null;
}

// Foto do cuidador (ou as iniciais, se ele ainda não enviou foto)
export function UserAvatar({ user, className = "" }) {
  const temFoto = user?.foto && !user.foto.endsWith("sem-foto.svg");
  return (
    <div className={`avatar ${className}`} style={temFoto ? { overflow: "hidden" } : undefined}>
      {temFoto ? <img src={user.foto} alt={user.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : iniciais(user?.nome)}
    </div>
  );
}
