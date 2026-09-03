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
