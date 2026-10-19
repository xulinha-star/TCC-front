import { useState } from "react";
import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { hora } from "../format.js";
import { Badge, Card, ElderAvatar, PageTitle, Status } from "../components/ui.jsx";
import { ElderModal } from "./Elders.jsx";

export function Health({ user, elder, reloadElders }) {
  const [modal, setModal] = useState(false);
  const { data: idoso, loading, error, reload } = useApi(() => api.idosos.buscar(elder.id), [elder.id]);

  const imc = idoso?.peso && idoso?.altura ? (idoso.peso / idoso.altura ** 2).toFixed(1) : null;
  const condicoes = (idoso?.doenca || "").split(/,| e /).map((item) => item.trim()).filter(Boolean);

  const saved = async () => {
    await Promise.all([reload(), reloadElders()]);
  };

  return (
    <>
      <PageTitle title="Informações de saúde" subtitle={`Dados importantes para o acompanhamento de ${elder.nome}.`} action={<button className="primary" onClick={() => setModal(true)}>Editar informações</button>} />
      {loading || error ? <Status loading={loading} error={error} onRetry={reload} /> : (
        <div className="health-grid">
          <Card>
            <h2>Resumo do perfil</h2>
            <div className="health-photo-row"><ElderAvatar elder={idoso} large /><div><strong>{idoso.nome}</strong><p>{idoso.idade} anos</p></div></div>
            <hr />
            <dl>
              <dt>Peso</dt><dd>{idoso.peso ? `${idoso.peso} kg` : "Não informado"}</dd>
              <dt>Altura</dt><dd>{idoso.altura ? `${idoso.altura} m` : "Não informado"}</dd>
              <dt>IMC</dt><dd>{imc ?? "—"}</dd>
            </dl>
            <button className="outline wide" onClick={() => setModal(true)}>Editar informações</button>
          </Card>
          <div>
            <Card>
              <div className="section-heading"><div><h2>Condições de saúde</h2><p>Condições acompanhadas</p></div><button className="text-button" onClick={() => setModal(true)}>Editar</button></div>
              <div className="health-tags">
                {condicoes.length ? condicoes.map((cond, index) => <Badge key={cond} kind={index % 2 ? "warning" : "danger"}>{cond}</Badge>) : <p className="muted">Nenhuma condição informada.</p>}
              </div>
            </Card>
            <Card>
              <div className="section-heading"><div><h2>Medicamentos em uso</h2></div></div>
              {idoso.medicamentos.length ? (
                <ul>{idoso.medicamentos.map((med) => <li key={med.id}>{hora(med.horario)} · {med.nome} {med.dosagem}</li>)}</ul>
              ) : <p className="note">Nenhum medicamento cadastrado.</p>}
            </Card>
          </div>
        </div>
      )}
      {modal && idoso && <ElderModal user={user} elder={idoso} close={() => setModal(false)} onSaved={saved} />}
    </>
  );
}
