import { useState } from "react";
import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { colors, hora, minutos } from "../format.js";
import { Card, PageTitle, Status } from "../components/ui.jsx";

function ScheduleModal({ elder, medicamentos, dispensadores, close, onSaved }) {
  const [form, setForm] = useState({
    id_medic: medicamentos[0]?.id || "",
    agen_horarioprevisto: hora(medicamentos[0]?.horario).replace("--:--", ""),
    id_dispensador: dispensadores[0]?.id_dispensador || "",
    agen_observacao: "",
  });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const change = (event) => {
    const { name, value } = event.target;
    const novo = { ...form, [name]: value };
    // Ao trocar o medicamento, sugere o horário cadastrado nele
    if (name === "id_medic") {
      const med = medicamentos.find((m) => m.id === Number(value));
      if (med) novo.agen_horarioprevisto = hora(med.horario);
    }
    setForm(novo);
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      await api.agendamentos.cadastrar({
        ...form,
        id_medic: Number(form.id_medic),
        id_dispensador: Number(form.id_dispensador),
        id_idoso: elder.id,
        agen_horarioprevisto: `${form.agen_horarioprevisto}:00`,
        agen_status: "Pendente",
        agen_retirado: false,
        agen_horarioretirada: null,
      });
      await onSaved();
      close();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={submit}>
        <button type="button" className="close" onClick={close}>×</button>
        <p className="eyebrow teal">NOVO HORÁRIO</p><h2>Agendar medicamento</h2>
        {!medicamentos.length ? <p className="form-error">Cadastre um medicamento antes de criar um horário.</p> : (
          <div className="form-grid">
            <label>Medicamento<select name="id_medic" value={form.id_medic} onChange={change} required>{medicamentos.map((med) => <option key={med.id} value={med.id}>{med.nome} · {med.dosagem}</option>)}</select></label>
            <label>Horário<input type="time" name="agen_horarioprevisto" value={form.agen_horarioprevisto} onChange={change} required /></label>
            <label>Dispensador<select name="id_dispensador" value={form.id_dispensador} onChange={change} required>{dispensadores.map((dis) => <option key={dis.id_dispensador} value={dis.id_dispensador}>MONI #{String(dis.id_dispensador).padStart(3, "0")} · {dis.dis_status}</option>)}</select></label>
          </div>
        )}
        <label>Observação<textarea name="agen_observacao" value={form.agen_observacao} onChange={change} placeholder="Ex.: tomar após o café da manhã" /></label>
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="outline" onClick={close}>Cancelar</button><button className="primary" disabled={sending || !medicamentos.length}>{sending ? "Salvando..." : "Salvar horário"}</button></div>
      </form>
    </div>
  );
}

export function Schedule({ elder }) {
  const [modal, setModal] = useState(false);
  const { data, loading, error, reload } = useApi(
    () => Promise.all([api.agendamentos.pesquisar({ idoso: elder.id }), api.medicamentos.pesquisar(elder.id), api.dispensadores.listar()]),
    [elder.id],
  );

  const [agendamentos = [], medicamentos = [], dispensadores = []] = data || [];
  const rotina = [...agendamentos].sort((a, b) => minutos(a.horarioPrevisto) - minutos(b.horarioPrevisto));
  const medIds = medicamentos.map((med) => med.id);

  const agora = new Date();
  const agoraMin = agora.getHours() * 60 + agora.getMinutes();
  const proximo = rotina.find((agen) => minutos(agen.horarioPrevisto) >= agoraMin) || rotina[0];
  const falta = proximo ? (minutos(proximo.horarioPrevisto) - agoraMin + 1440) % 1440 : 0;

  // Semana atual (segunda a domingo)
  const segunda = new Date(agora);
  segunda.setDate(agora.getDate() - ((agora.getDay() + 6) % 7));
  const dias = Array.from({ length: 7 }, (_, i) => {
    const dia = new Date(segunda);
    dia.setDate(segunda.getDate() + i);
    return dia;
  });
  const fmt = (dia) => dia.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

  return (
    <>
      <PageTitle title="Rotina e horários" subtitle="Organize os horários de administração dos medicamentos." action={<button className="primary" onClick={() => setModal(true)} disabled={loading}>+ Novo horário</button>} />
      {loading || error ? <Status loading={loading} error={error} onRetry={reload} /> : (
        <div className="schedule-layout">
          <Card>
            <div className="section-heading">
              <div><h2>Agenda diária</h2><p>{fmt(dias[0])} a {fmt(dias[6])}</p></div>
            </div>
            <div className="weekdays">
              {dias.map((dia) => {
                const hoje = dia.toDateString() === agora.toDateString();
                const nome = dia.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "").toUpperCase();
                return <div className={hoje ? "today" : ""} key={dia.toISOString()}>{nome} {dia.getDate()}<strong>{hoje ? "Hoje" : ""}</strong></div>;
              })}
            </div>
            <div className="agenda">
              {rotina.map((agen) => (
                <div key={agen.id}><span>{hora(agen.horarioPrevisto)}</span><b className={`event ${colors[Math.max(0, medIds.indexOf(agen.medicamento.id)) % colors.length]}`}>{agen.medicamento.nome}<br /><small>{agen.medicamento.dosagem}{agen.observacao ? ` · ${agen.observacao}` : ""}</small></b></div>
              ))}
              {!rotina.length && <p className="muted">Nenhum horário cadastrado ainda.</p>}
            </div>
          </Card>
          <Card className="routine-side">
            <h2>Próximo horário</h2>
            {proximo ? (
              <>
                <p className="next-time">{hora(proximo.horarioPrevisto)}</p><strong>{proximo.medicamento.nome} {proximo.medicamento.dosagem}</strong>
                <p className="muted">Em aproximadamente {Math.floor(falta / 60)}h {falta % 60}min</p>
              </>
            ) : <p className="muted">Sem horários agendados.</p>}
            <hr /><h3>Regras da rotina</h3>
            <ul><li>Janela de tolerância: 30 min</li><li>Alerta ao cuidador após atraso</li><li>Notificação pelo Telegram ativa</li></ul>
          </Card>
        </div>
      )}
      {modal && data && <ScheduleModal elder={elder} medicamentos={medicamentos} dispensadores={dispensadores} close={() => setModal(false)} onSaved={reload} />}
    </>
  );
}
