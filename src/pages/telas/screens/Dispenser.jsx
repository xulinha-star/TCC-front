import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { colors, dataHora, hora, LOW_STOCK, minutos } from "../format.js";
import { Badge, Card, PageTitle, Status } from "../components/ui.jsx";

export function Dispenser({ elder }) {
  const { data, loading, error, reload } = useApi(
    () =>
      Promise.all([
        api.agendamentos.pesquisar({ idoso: elder.id }),
        api.medicamentos.pesquisar(elder.id),
        api.dispensadores.listar(),
      ]),
    [elder.id],
  );

  const [agendamentos = [], medicamentos = [], dispensadores = []] = data || [];
  // O dispensador do idoso é o que aparece nos agendamentos dele
  const idDispensador = agendamentos[0]?.dispensador.id;
  const dispensador = dispensadores.find(
    (dis) => dis.id_dispensador === idDispensador,
  );
  const ativo = dispensador?.dis_status === "Ativo";
  const maxEstoque = Math.max(
    50,
    ...medicamentos.map((med) => med.quantidade || 0),
  );

  const agora = new Date();
  const agoraMin = agora.getHours() * 60 + agora.getMinutes();
  const pendentes = agendamentos
    .filter((agen) => !agen.retirado)
    .sort((a, b) => minutos(a.horarioPrevisto) - minutos(b.horarioPrevisto));
  const proxima =
    pendentes.find((agen) => minutos(agen.horarioPrevisto) >= agoraMin) ||
    pendentes[0];

  return (
    <>
      <PageTitle
        title="Dispensador inteligente"
        subtitle={`Acompanhe o dispositivo conectado a ${elder.nome}.`}
      />
      {loading || error ? (
        <Status loading={loading} error={error} onRetry={reload} />
      ) : (
        <div className="dispenser-grid">
          <Card className="device-card">
            {dispensador ? (
              <>
                <div className="device-status">
                  <div>
                    <span className="device-dot"></span>
                    <strong>
                      {ativo ? "Online e funcionando" : dispensador.dis_status}
                    </strong>
                    <p>
                      Última leitura: {dataHora(dispensador.dis_ultimaleitura)}
                    </p>
                  </div>
                  <Badge kind={ativo ? "success" : "warning"}>
                    {dispensador.dis_status}
                  </Badge>
                </div>
                <div className="device-visual">
                  <div className="dispenser-box">
                    <span className="screen">
                      {proxima ? hora(proxima.horarioPrevisto) : "--:--"}
                    </span>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <div>
                    <h2>
                      Dispensador MONI #
                      {String(dispensador.id_dispensador).padStart(3, "0")}
                    </h2>
                    <p>Conectado via Wi-Fi</p>
                  </div>
                </div>
                <hr />
                <div className="device-foot">
                  <span>
                    Peso atual <strong>{dispensador.dis_pesoatual} g</strong>
                  </span>
                  <span>
                    Status <strong>{dispensador.dis_status}</strong>
                  </span>
                  <span>
                    Próxima liberação{" "}
                    <strong>
                      {proxima ? hora(proxima.horarioPrevisto) : "—"}
                    </strong>
                  </span>
                </div>
              </>
            ) : (
              <div className="empty">
                <span>▣</span>
                <h2>Nenhum dispensador vinculado</h2>
                <p>
                  Crie um horário na tela "Rotina e horários" para vincular um
                  dispensador.
                </p>
              </div>
            )}
          </Card>
          <Card>
            <div className="section-heading">
              <div>
                <h2>Compartimentos</h2>
                <p>Verifique os níveis de cada medicamento.</p>
              </div>
              <button className="text-button" onClick={reload}>
                Atualizar ↻
              </button>
            </div>
            {medicamentos.map((med, index) => (
              <div className="compartment" key={med.id}>
                <span
                  className={`comp-number ${colors[index % colors.length]}`}
                >
                  {index + 1}
                </span>
                <div>
                  <strong>{med.nome}</strong>
                  <p>{med.dosagem}</p>
                </div>
                <div className="comp-stock">
                  <span>
                    <i
                      style={{
                        width: `${(med.quantidade / maxEstoque) * 100}%`,
                      }}
                    ></i>
                  </span>
                  <strong>
                    {med.quantidade} de {maxEstoque} un.
                  </strong>
                </div>
                <Badge
                  kind={med.quantidade <= LOW_STOCK ? "warning" : "success"}
                >
                  {med.quantidade <= LOW_STOCK ? "Reabastecer" : "Normal"}
                </Badge>
              </div>
            ))}
            {!medicamentos.length && (
              <p className="muted">Nenhum medicamento cadastrado.</p>
            )}
          </Card>
        </div>
      )}
    </>
  );
}
