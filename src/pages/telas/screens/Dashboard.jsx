import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { hora, LOW_STOCK, minutos, periodo, primeiroNome, situacao } from "../format.js";
import { Badge, Card, ElderAvatar, PageTitle, Status } from "../components/ui.jsx";

export function Dashboard({ user, elder, elders, setPage, selectElder }) {
  const { data, loading, error, reload } = useApi(
    () => Promise.all([api.agendamentos.pesquisar({ idoso: elder.id }), api.medicamentos.pesquisar(elder.id)]),
    [elder.id],
  );

  const [agendamentos = [], medicamentos = []] = data || [];
  const rotina = [...agendamentos].sort((a, b) => minutos(a.horarioPrevisto) - minutos(b.horarioPrevisto));
  const retirados = agendamentos.filter((agen) => agen.retirado).length;
  const pendentes = agendamentos.filter((agen) => !agen.retirado);
  const estoqueBaixo = medicamentos.filter((med) => med.quantidade <= LOW_STOCK);
  const adesao = agendamentos.length ? Math.round((retirados / agendamentos.length) * 100) : 0;
  const dispensador = agendamentos[0]?.dispensador;
  const hoje = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

  return (
    <>
      <PageTitle title={`Olá, ${primeiroNome(user.nome)}!`} subtitle={`Veja como está a rotina de ${elder.nome} hoje.`} />
      <div className="elder-strip">
        <ElderAvatar elder={elder} />
        <div><strong>{elder.nome}</strong><span>{elder.idade} anos · Idoso(a) monitorado(a)</span></div>
        {dispensador ? (
          <Badge kind={dispensador.status === "Ativo" ? "success" : "warning"}>● Dispensador {dispensador.status?.toLowerCase()}</Badge>
        ) : (
          <Badge>Sem dispensador</Badge>
        )}
        {elders.length > 1 ? (
          <select className="elder-select" value={elder.id} onChange={(event) => selectElder(Number(event.target.value))} aria-label="Trocar idoso">
            {elders.map((idoso) => <option key={idoso.id} value={idoso.id}>{idoso.nome}</option>)}
          </select>
        ) : (
          <button className="outline" onClick={() => setPage("elders")}>Ver idosos</button>
        )}
      </div>
      {loading || error ? <Status loading={loading} error={error} onRetry={reload} /> : (
        <>
          <div className="stats">
            <Card><span className="stat-icon green">✓</span><div><small>Medicamentos hoje</small><strong>{retirados} de {agendamentos.length}</strong><p>retirados</p></div></Card>
            <Card><span className="stat-icon orange">!</span><div><small>Pendentes</small><strong>{pendentes.length}</strong><p>{pendentes.length ? "requer atenção" : "tudo em dia"}</p></div></Card>
            <Card><span className="stat-icon blue">▣</span><div><small>Estoque baixo</small><strong>{estoqueBaixo.length}</strong><p>medicamento(s)</p></div></Card>
            <Card><span className="stat-icon purple">↗</span><div><small>Adesão</small><strong>{adesao}%</strong><p>retiradas confirmadas</p></div></Card>
          </div>
          <div className="dashboard-grid">
            <Card className="schedule-card">
              <div className="section-heading"><div><h2>Rotina de hoje</h2><p>{hoje}</p></div><button className="text-button" onClick={() => setPage("schedule")}>Ver agenda →</button></div>
              <div className="timeline">
                {rotina.length ? rotina.map((agen) => {
                  const sit = situacao(agen);
                  return (
                    <div className="dose-row" key={agen.id}>
                      <div className="time"><strong>{hora(agen.horarioPrevisto)}</strong><span>{periodo(agen.horarioPrevisto)}</span></div>
                      <div className={`line ${sit.line}`}></div>
                      <div className="dose-info"><strong>{agen.medicamento.nome}</strong><span>{agen.medicamento.dosagem}{agen.observacao ? ` · ${agen.observacao}` : ""}</span></div>
                      <Badge kind={sit.kind}>{sit.kind === "success" ? "✓ " : ""}{sit.short}</Badge>
                    </div>
                  );
                }) : <p className="muted">Nenhum horário agendado.</p>}
              </div>
            </Card>
            <Card className="attention-card">
              <div className="section-heading"><div><h2>Precisa de atenção</h2><p>Itens que pedem uma ação sua.</p></div><span className="attention-count">{estoqueBaixo.length + pendentes.length}</span></div>
              {estoqueBaixo.map((med) => (
                <div className="attention-item" key={`med-${med.id}`}><span className="alert-symbol warning">!</span><div><strong>{med.nome} acabando</strong><p>Restam {med.quantidade} unidades. Reabasteça em breve.</p><button onClick={() => setPage("dispenser")}>Ver dispensador →</button></div></div>
              ))}
              {pendentes.map((agen) => (
                <div className="attention-item" key={`agen-${agen.id}`}><span className="alert-symbol danger">!</span><div><strong>Horário não confirmado</strong><p>A retirada de {agen.medicamento.nome} às {hora(agen.horarioPrevisto)} ainda não foi registrada.</p><button onClick={() => setPage("history")}>Ver histórico →</button></div></div>
              ))}
              {!estoqueBaixo.length && !pendentes.length && <p className="muted">Nada pendente por aqui. 🎉</p>}
            </Card>
          </div>
        </>
      )}
    </>
  );
}
