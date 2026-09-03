import { useMemo, useState } from "react";
import { Badge, Card, PageTitle } from "../components/ui.jsx";

const administrationRows = [
  { date: "Hoje, 08:03", med: "Losartana Potássica", dose: "50 mg", result: "Retirado no horário", kind: "success" },
  { date: "Ontem, 20:04", med: "Sinvastatina", dose: "20 mg", result: "Retirado no horário", kind: "success" },
  { date: "Ontem, 12:42", med: "Metformina", dose: "850 mg", result: "Retirado com atraso", kind: "warning" },
  { date: "Ontem, 08:01", med: "Losartana Potássica", dose: "50 mg", result: "Retirado no horário", kind: "success" },
  { date: "18 ago, 20:00", med: "Sinvastatina", dose: "20 mg", result: "Não confirmado", kind: "danger" },
];

export function History() {
  const [filter, setFilter] = useState("Todos");
  const rows = useMemo(() => administrationRows.filter((row) => filter === "Todos" || row.kind === filter), [filter]);

  return (
    <>
      <PageTitle title="Histórico de administrações" subtitle="Registros de retirada identificados pelo dispensador." />
      <div className="history-summary">
        <Card><small>Adesão nos últimos 7 dias</small><strong>92%</strong><div className="progress"><i style={{ width: "92%" }} /></div></Card>
        <Card><small>Registros no período</small><strong>20</strong><p className="online">↑ 3% em relação à semana anterior</p></Card>
        <Card><small>Irregularidades</small><strong>2</strong><p className="warning-text">Requerem acompanhamento</p></Card>
      </div>
      <Card>
        <div className="section-heading">
          <div><h2>Registros recentes</h2><p>20 de agosto de 2026</p></div>
          <div className="filter-pills">
            {["Todos", "success", "warning", "danger"].map((value) => (
              <button key={value} className={filter === value ? "selected" : ""} onClick={() => setFilter(value)}>
                {value === "Todos" ? "Todos" : value === "success" ? "No horário" : value === "warning" ? "Com atraso" : "Não confirmados"}
              </button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Data e hora</th><th>Medicamento</th><th>Dosagem</th><th>Registro</th><th>Origem</th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.date + row.med}>
                  <td><strong>{row.date}</strong></td><td>{row.med}</td><td>{row.dose}</td>
                  <td><Badge kind={row.kind}>{row.kind === "success" ? "✓ " : row.kind === "warning" ? "! " : "× "}{row.result}</Badge></td>
                  <td><small>▣ Dispensador</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
