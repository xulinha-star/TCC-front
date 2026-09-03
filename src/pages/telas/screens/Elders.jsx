import { useState } from "react";
import { Badge, Card, PageTitle } from "../components/ui.jsx";

function ElderModal({ close }) {
  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={(event) => { event.preventDefault(); close(); }}>
        <button type="button" className="close" onClick={close}>×</button>
        <p className="eyebrow teal">NOVO PERFIL</p>
        <h2>Adicionar idoso</h2>
        <div className="form-grid">
          <label>Nome completo<input required placeholder="Ex.: Maria da Silva Costa" /></label>
          <label>Data de nascimento<input type="date" required /></label>
          <label>Parentesco<select defaultValue=""><option value="" disabled>Selecione</option><option>Mãe</option><option>Pai</option><option>Avó / Avô</option><option>Outro</option></select></label>
          <label>Contato de emergência<input placeholder="(00) 00000-0000" /></label>
        </div>
        <label>Observações de saúde<textarea placeholder="Alergias, restrições ou informações importantes..." /></label>
        <div className="modal-actions"><button type="button" className="outline" onClick={close}>Cancelar</button><button className="primary">Salvar perfil</button></div>
      </form>
    </div>
  );
}

export function Elders() {
  const [modal, setModal] = useState(false);

  return (
    <>
      <PageTitle title="Idosos" subtitle="Gerencie os perfis das pessoas monitoradas." action={<button className="primary" onClick={() => setModal(true)}>+ Adicionar idoso</button>} />
      <div className="toolbar"><input placeholder="Buscar por nome..." /><button className="outline">Filtros ⌄</button></div>
      <div className="elder-grid">
        <Card className="elder-card">
          <div className="elder-card-top"><div className="elder-photo large">MC</div><Badge kind="success">● Monitorado</Badge></div>
          <h2>Maria da Silva Costa</h2><p>78 anos · Dona Maria</p><hr />
          <div className="elder-details"><span>◷ Próximo horário</span><strong>12:00 · Metformina</strong><span>▣ Dispensador</span><strong className="online">● Online</strong></div>
          <button className="outline wide">Ver perfil</button>
        </Card>
        <button className="add-elder" onClick={() => setModal(true)}><span>+</span>Adicionar novo idoso</button>
      </div>
      {modal && <ElderModal close={() => setModal(false)} />}
    </>
  );
}
