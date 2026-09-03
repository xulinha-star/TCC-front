import { medications } from "../data.js";
import { Badge, Card, PageTitle } from "../components/ui.jsx";

export function Dashboard({ setPage }) {
  return (
    <>
      <PageTitle title="Olá, Ana!" subtitle="Veja como está a rotina da Dona Maria hoje." />
      <div className="elder-strip">
        <div className="elder-photo">MC</div>
        <div><strong>Maria da Silva Costa</strong><span>78 anos · Idosa monitorada</span></div>
        <Badge kind="success">● Dispensador online</Badge>
        <button className="outline" onClick={() => setPage("elders")}>Trocar idoso ⌄</button>
      </div>
      <div className="stats">
        <Card><span className="stat-icon green">✓</span><div><small>Medicamentos hoje</small><strong>1 de 3</strong><p>retirado no horário</p></div></Card>
        <Card><span className="stat-icon orange">!</span><div><small>Pendentes</small><strong>1</strong><p>requer atenção</p></div></Card>
        <Card><span className="stat-icon blue">▣</span><div><small>Estoque baixo</small><strong>1</strong><p>medicamento</p></div></Card>
        <Card><span className="stat-icon purple">↗</span><div><small>Adesão semanal</small><strong>92%</strong><p>+4% em relação à semana</p></div></Card>
      </div>
      <div className="dashboard-grid">
        <Card className="schedule-card">
          <div className="section-heading"><div><h2>Rotina de hoje</h2><p>Quinta-feira, 20 de agosto</p></div><button className="text-button" onClick={() => setPage("schedule")}>Ver agenda →</button></div>
          <div className="timeline">
            {medications.map((medication, index) => (
              <div className="dose-row" key={medication.id}>
                <div className="time"><strong>{medication.time}</strong><span>{index === 0 ? "manhã" : index === 1 ? "tarde" : "noite"}</span></div>
                <div className={`line ${medication.status.toLowerCase()}`}></div>
                <div className="dose-info"><strong>{medication.name}</strong><span>{medication.dose} · 1 comprimido</span></div>
                <Badge kind={medication.status === "Tomado" ? "success" : medication.status === "Pendente" ? "warning" : "neutral"}>{medication.status === "Tomado" ? "✓ " : ""}{medication.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card className="attention-card">
          <div className="section-heading"><div><h2>Precisa de atenção</h2><p>Itens que pedem uma ação sua.</p></div><span className="attention-count">2</span></div>
          <div className="attention-item"><span className="alert-symbol warning">!</span><div><strong>Metformina em falta</strong><p>Restam 4 comprimidos. Reabasteça em breve.</p><button onClick={() => setPage("dispenser")}>Ver dispensador →</button></div></div>
          <div className="attention-item"><span className="alert-symbol danger">!</span><div><strong>Horário não confirmado</strong><p>A retirada de 12:00 ainda não foi registrada.</p><button onClick={() => setPage("history")}>Ver histórico →</button></div></div>
        </Card>
      </div>
    </>
  );
}
