import { useState } from "react";
import { medications } from "../data.js";
import { Badge, Card, PageTitle } from "../components/ui.jsx";

function MedicationModal({ close }) {
  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={(event) => { event.preventDefault(); close(); }}>
        <button type="button" className="close" onClick={close}>×</button>
        <p className="eyebrow teal">NOVO MEDICAMENTO</p><h2>Adicionar medicamento</h2>
        <div className="form-grid">
          <label>Nome do medicamento<input required placeholder="Ex.: Losartana" /></label>
          <label>Dosagem<input required placeholder="Ex.: 50 mg" /></label>
          <label>Quantidade atual<input type="number" min="0" placeholder="Ex.: 30" /></label>
          <label>Tipo<select><option>Comprimido</option><option>Cápsula</option><option>Gotas</option><option>Outro</option></select></label>
        </div>
        <label>Orientações<textarea placeholder="Ex.: tomar após o café da manhã" /></label>
        <div className="modal-actions"><button type="button" className="outline" onClick={close}>Cancelar</button><button className="primary">Salvar medicamento</button></div>
      </form>
    </div>
  );
}

export function Medications() {
  const [modal, setModal] = useState(false);

  return (
    <>
      <PageTitle title="Medicamentos" subtitle="Cadastre e acompanhe os medicamentos da Dona Maria." action={<button className="primary" onClick={() => setModal(true)}>+ Adicionar medicamento</button>} />
      <Card>
        <div className="section-heading"><div><h2>Medicamentos em uso</h2><p>3 medicamentos cadastrados</p></div><input className="small-input" placeholder="Buscar medicamento" /></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Medicamento</th><th>Dosagem</th><th>Horários</th><th>Estoque</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {medications.map((medication) => (
                <tr key={medication.id}>
                  <td><span className={`med-icon ${medication.color}`}>▣</span><strong>{medication.name}</strong><small>Uso contínuo</small></td>
                  <td>{medication.dose}<small>1 comprimido</small></td>
                  <td><Badge>{medication.time}</Badge></td>
                  <td><div className="stock"><span><i style={{ width: `${Math.min(100, medication.stock * 5)}%` }}></i></span>{medication.stock} un.</div></td>
                  <td><Badge kind={medication.stock <= 5 ? "warning" : "success"}>{medication.stock <= 5 ? "Estoque baixo" : "Em dia"}</Badge></td>
                  <td><button className="dots">•••</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {modal && <MedicationModal close={() => setModal(false)} />}
    </>
  );
}
