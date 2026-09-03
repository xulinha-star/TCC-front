import { Card, PageTitle } from "../components/ui.jsx";

export function Schedule() {
  return (
    <>
      <PageTitle title="Rotina e horários" subtitle="Organize os horários de administração dos medicamentos." action={<button className="primary">+ Novo horário</button>} />
      <div className="schedule-layout">
        <Card>
          <div className="section-heading">
            <div><h2>Agenda semanal</h2><p>20 a 26 de agosto</p></div>
            <div className="week-nav"><button>‹</button><button>Hoje</button><button>›</button></div>
          </div>
          <div className="weekdays">
            {["SEG 18", "TER 19", "QUA 20", "QUI 21", "SEX 22", "SÁB 23", "DOM 24"].map((day, index) => (
              <div className={index === 3 ? "today" : ""} key={day}>{day}<strong>{index === 3 ? "Hoje" : ""}</strong></div>
            ))}
          </div>
          <div className="agenda">
            <div><span>08:00</span><b className="event blue">Losartana<br /><small>50 mg</small></b></div>
            <div><span>12:00</span><b className="event orange">Metformina<br /><small>850 mg</small></b></div>
            <div><span>20:00</span><b className="event purple">Sinvastatina<br /><small>20 mg</small></b></div>
          </div>
        </Card>
        <Card className="routine-side">
          <h2>Próximo horário</h2><p className="next-time">12:00</p><strong>Metformina 850 mg</strong><p className="muted">Em aproximadamente 1h 25min</p>
          <hr /><h3>Regras da rotina</h3>
          <ul><li>Janela de tolerância: 30 min</li><li>Alerta ao cuidador após atraso</li><li>Notificação pelo Telegram ativa</li></ul>
          <button className="outline wide">Editar preferências</button>
        </Card>
      </div>
    </>
  );
}
