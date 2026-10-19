import { Badge, Card, PageTitle } from "../components/ui.jsx";

export function Alerts({ alerts, dismiss }) {
  return (
    <>
      <PageTitle title="Alertas e notificações" subtitle="Acompanhe situações importantes da rotina medicamentosa." action={<button className="outline" onClick={() => dismiss(alerts.map((alert) => alert.id))} disabled={!alerts.length}>Marcar todos como lidos</button>} />
      <div className="alert-preferences"><span>♧</span><div><strong>Notificações pelo Telegram estão ativas</strong><p>Você receberá alertas importantes diretamente no aplicativo.</p></div><button className="outline">Gerenciar</button></div>
      <div className="alerts-list">
        {alerts.length ? alerts.map((alert) => (
          <Card className="alert-card" key={alert.id}>
            <span className={`alert-symbol ${alert.type}`}>{alert.type === "info" ? "i" : "!"}</span>
            <div className="alert-content">
              <div><Badge kind={alert.type}>{alert.label}</Badge><small>{alert.time}</small></div>
              <h2>{alert.title}</h2><p>{alert.text}</p>
            </div>
            <button className="dismiss" aria-label="Marcar como lido" onClick={() => dismiss([alert.id])}>×</button>
          </Card>
        )) : (
          <Card className="empty"><span>✓</span><h2>Tudo em ordem!</h2><p>Não há alertas pendentes no momento.</p></Card>
        )}
      </div>
    </>
  );
}
