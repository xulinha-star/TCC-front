import { medications } from "../data.js";
import { Badge, Card, PageTitle } from "../components/ui.jsx";

export function Dispenser() {
  return (
    <>
      <PageTitle title="Dispensador inteligente" subtitle="Acompanhe o dispositivo conectado à Dona Maria." />
      <div className="dispenser-grid">
        <Card className="device-card">
          <div className="device-status"><div><span className="device-dot"></span><strong>Online e funcionando</strong><p>Última sincronização: há 2 minutos</p></div><Badge kind="success">Conectado</Badge></div>
          <div className="device-visual">
            <div className="dispenser-box"><span className="screen">12:00</span><i></i><i></i><i></i></div>
            <div><h2>Dispensador MONI #001</h2><p>Conectado via Wi-Fi</p><button className="outline">Ver detalhes técnicos</button></div>
          </div>
          <hr />
          <div className="device-foot"><span>Bateria <strong>86%</strong></span><span>Wi-Fi <strong>Excelente</strong></span><span>Próxima liberação <strong>12:00</strong></span></div>
        </Card>
        <Card>
          <div className="section-heading"><div><h2>Compartimentos</h2><p>Verifique os níveis de cada medicamento.</p></div><button className="text-button">Atualizar ↻</button></div>
          {medications.map((medication, index) => (
            <div className="compartment" key={medication.id}>
              <span className={`comp-number ${medication.color}`}>{index + 1}</span>
              <div><strong>{medication.name}</strong><p>{medication.dose}</p></div>
              <div className="comp-stock"><span><i style={{ width: `${medication.stock * 5}%` }}></i></span><strong>{medication.stock} de 20 un.</strong></div>
              <Badge kind={medication.stock <= 5 ? "warning" : "success"}>{medication.stock <= 5 ? "Reabastecer" : "Normal"}</Badge>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}
