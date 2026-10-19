import { useMemo, useState } from "react";
import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { dataHora, hora, situacao } from "../format.js";
import { Badge, Card, PageTitle, Status } from "../components/ui.jsx";

export function History({ elder }) {
  const [filter, setFilter] = useState("Todos");
  const { data, loading, error, reload } = useApi(() => api.agendamentos.pesquisar({ idoso: elder.id }), [elder.id]);

  const registros = useMemo(
    () =>
      (data || [])
        .map((agen) => ({ ...agen, sit: situacao(agen) }))
        .sort((a, b) => new Date(b.horarioRetirada || 0) - new Date(a.horarioRetirada || 0)),
    [data],
  );
  const rows = registros.filter((row) => filter === "Todos" || row.sit.kind === filter);
  const retirados = registros.filter((row) => row.retirado).length;
  const adesao = registros.length ? Math.round((retirados / registros.length) * 100) : 0;
  const irregulares = registros.filter((row) => row.sit.kind !== "success").length;

  return (
    <>
      <PageTitle title="Histórico de administrações" subtitle="Registros de retirada identificados pelo dispensador." />
      {loading || error ? <Status loading={loading} error={error} onRetry={reload} /> : (
        <>
          <div className="history-summary">
            <Card><small>Adesão</small><strong>{adesao}%</strong><div className="progress"><i style={{ width: `${adesao}%` }} /></div></Card>
            <Card><small>Registros</small><strong>{registros.length}</strong><p className="online">{retirados} retirada(s) confirmada(s)</p></Card>
            <Card><small>Irregularidades</small><strong>{irregulares}</strong><p className="warning-text">{irregulares ? "Requerem acompanhamento" : "Nenhuma"}</p></Card>
          </div>
          <Card>
            <div className="section-heading">
              <div><h2>Registros recentes</h2><p>{elder.nome}</p></div>
              <div className="filter-pills">
                {["Todos", "success", "warning", "danger"].map((value) => (
                  <button key={value} className={filter === value ? "selected" : ""} onClick={() => setFilter(value)}>
                    {value === "Todos" ? "Todos" : value === "success" ? "No horário" : value === "warning" ? "Atraso / pendente" : "Não confirmados"}
                  </button>
                ))}
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Data e hora</th><th>Medicamento</th><th>Dosagem</th><th>Registro</th><th>Origem</th></tr></thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td><strong>{row.horarioRetirada ? dataHora(row.horarioRetirada) : `Previsto ${hora(row.horarioPrevisto)}`}</strong></td><td>{row.medicamento.nome}</td><td>{row.medicamento.dosagem}</td>
                      <td><Badge kind={row.sit.kind}>{row.sit.kind === "success" ? "✓ " : row.sit.kind === "warning" ? "! " : "× "}{row.sit.label}</Badge></td>
                      <td><small>▣ Dispensador #{String(row.dispensador.id).padStart(3, "0")}</small></td>
                    </tr>
                  ))}
                  {!rows.length && <tr><td colSpan="5"><small>Nenhum registro encontrado.</small></td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </>
  );
}
