import { useState } from "react";
import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { colors, DIAS_SEMANA, hora, minutos, OPCOES_DIAS, textoDias, tomaNoDia } from "../format.js";
import { Card, PageTitle, Status } from "../components/ui.jsx";

const NOVO = "novo"; // valor da opção "+ Cadastrar novo medicamento" no select

function ScheduleModal({ elder, medicamentos, dispensadores, close, onSaved }) {
  const [form, setForm] = useState({
    id_medic: medicamentos[0]?.id || NOVO,
    agen_horarioprevisto: hora(medicamentos[0]?.horario).replace("--:--", ""),
    id_dispensador: dispensadores[0]?.id_dispensador || "",
    agen_observacao: "",
    opcaoDias: "todos",
  });
  // Campos do medicamento novo (só aparecem quando escolhe "+ Cadastrar novo medicamento")
  const [novoMed, setNovoMed] = useState({ med_nome: "", med_dosagem: "", med_qtdisp: "" });
  // Dias marcados quando a opção é "Escolher os dias..."
  const [diasEscolhidos, setDiasEscolhidos] = useState([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const cadastrandoMed = form.id_medic === NOVO;

  const change = (event) => {
    const { name, value } = event.target;
    const novo = { ...form, [name]: value };
    // Ao trocar o medicamento, sugere o horário cadastrado nele
    if (name === "id_medic" && value !== NOVO) {
      const med = medicamentos.find((m) => m.id === Number(value));
      if (med) novo.agen_horarioprevisto = hora(med.horario);
    }
    setForm(novo);
  };

  const changeNovoMed = (event) => setNovoMed({ ...novoMed, [event.target.name]: event.target.value });

  const toggleDia = (id) => {
    setError("");
    setDiasEscolhidos(diasEscolhidos.includes(id) ? diasEscolhidos.filter((d) => d !== id) : [...diasEscolhidos, id]);
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    const opcao = OPCOES_DIAS.find((op) => op.value === form.opcaoDias);
    const dias = opcao.dias || diasEscolhidos;
    if (!dias.length) return setError("Escolha pelo menos um dia da semana.");

    setSending(true);
    let medCriado = null;
    try {
      let idMedic = Number(form.id_medic);
      if (cadastrandoMed) {
        const med = await api.medicamentos.cadastrar({
          ...novoMed,
          med_qtdisp: Number(novoMed.med_qtdisp) || 0,
          med_horario: `${form.agen_horarioprevisto}:00`,
          id_idoso: elder.id,
        });
        medCriado = med.id_medic;
        idMedic = med.id_medic;
      }

      await api.agendamentos.cadastrar({
        id_medic: idMedic,
        id_dispensador: Number(form.id_dispensador),
        id_idoso: elder.id,
        agen_horarioprevisto: `${form.agen_horarioprevisto}:00`,
        agen_observacao: form.agen_observacao,
        agen_dias: dias.length === 7 ? null : dias,
        agen_status: "Pendente",
        agen_retirado: false,
        agen_horarioretirada: null,
      });
      await onSaved();
      close();
    } catch (err) {
      // Se o medicamento novo foi criado mas o horário falhou, desfaz o cadastro do medicamento
      if (medCriado) await api.medicamentos.deletar(medCriado).catch(() => {});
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
        <div className="form-grid">
          <label>Medicamento
            <select name="id_medic" value={form.id_medic} onChange={change} required>
              {medicamentos.map((med) => <option key={med.id} value={med.id}>{med.nome} · {med.dosagem}</option>)}
              <option value={NOVO}>+ Cadastrar novo medicamento</option>
            </select>
          </label>
          <label>Horário<input type="time" name="agen_horarioprevisto" value={form.agen_horarioprevisto} onChange={change} required /></label>
        </div>
        {cadastrandoMed && (
          <div className="new-med">
            <p className="eyebrow teal">NOVO MEDICAMENTO</p>
            <div className="form-grid three">
              <label>Nome<input name="med_nome" value={novoMed.med_nome} onChange={changeNovoMed} required placeholder="Ex.: Losartana" /></label>
              <label>Dosagem<input name="med_dosagem" value={novoMed.med_dosagem} onChange={changeNovoMed} required placeholder="Ex.: 50 mg" /></label>
              <label>Quantidade<input name="med_qtdisp" type="number" min="0" value={novoMed.med_qtdisp} onChange={changeNovoMed} placeholder="Ex.: 30" /></label>
            </div>
          </div>
        )}
        <div className="form-grid">
          <label>Dias da semana
            <select name="opcaoDias" value={form.opcaoDias} onChange={change} required>
              {OPCOES_DIAS.map((op) => <option key={op.value} value={op.value}>{op.label}</option>)}
            </select>
          </label>
          <label>Dispensador
            <select name="id_dispensador" value={form.id_dispensador} onChange={change} required>
              {dispensadores.map((dis) => <option key={dis.id_dispensador} value={dis.id_dispensador}>MONI #{String(dis.id_dispensador).padStart(3, "0")} · {dis.dis_status}</option>)}
            </select>
          </label>
        </div>
        {form.opcaoDias === "personalizado" && (
          <div className="day-picker" role="group" aria-label="Dias da semana">
            {DIAS_SEMANA.map((dia) => (
              <button type="button" key={dia.id} className={diasEscolhidos.includes(dia.id) ? "selected" : ""} aria-pressed={diasEscolhidos.includes(dia.id)} title={dia.nome} onClick={() => toggleDia(dia.id)}>
                {dia.curto}
              </button>
            ))}
          </div>
        )}
        <label>Observação<textarea name="agen_observacao" value={form.agen_observacao} onChange={change} placeholder="Ex.: tomar após o café da manhã" /></label>
        {!dispensadores.length && <p className="form-error">Nenhum dispensador cadastrado no sistema.</p>}
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="outline" onClick={close}>Cancelar</button><button className="primary" disabled={sending || !dispensadores.length}>{sending ? "Salvando..." : "Salvar horário"}</button></div>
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
  // Próximo horário: só considera os medicamentos que o idoso toma hoje
  const deHoje = rotina.filter((agen) => tomaNoDia(agen, agora.getDay()));
  const proximo = deHoje.find((agen) => minutos(agen.horarioPrevisto) >= agoraMin) || deHoje[0];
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

  const remove = async (agen) => {
    if (!confirm(`Excluir o horário das ${hora(agen.horarioPrevisto)} de ${agen.medicamento.nome}?\n\nOs alertas desse horário também serão apagados. O medicamento continua cadastrado.`)) return;
    try {
      await api.agendamentos.deletar(agen.id);
      reload();
    } catch (err) {
      alert(`Não foi possível excluir o horário: ${err.message}`);
    }
  };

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
                <div key={agen.id} className="agenda-row">
                  <span>{hora(agen.horarioPrevisto)}</span>
                  <b className={`event ${colors[Math.max(0, medIds.indexOf(agen.medicamento.id)) % colors.length]}`}>{agen.medicamento.nome}<br /><small>{agen.medicamento.dosagem}{agen.observacao ? ` · ${agen.observacao}` : ""}</small><br /><small className="event-days">◷ {textoDias(agen.dias)}</small></b>
                  <button className="agenda-delete" title="Excluir horário" aria-label={`Excluir horário das ${hora(agen.horarioPrevisto)} de ${agen.medicamento.nome}`} onClick={() => remove(agen)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" />
                    </svg>
                  </button>
                </div>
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
            ) : <p className="muted">Sem horários para hoje.</p>}
            <hr /><h3>Regras da rotina</h3>
            <ul><li>Janela de tolerância: 30 min</li><li>Alerta ao cuidador após atraso</li><li>Notificação pelo Telegram ativa</li></ul>
          </Card>
        </div>
      )}
      {modal && data && <ScheduleModal elder={elder} medicamentos={medicamentos} dispensadores={dispensadores} close={() => setModal(false)} onSaved={reload} />}
    </>
  );
}
