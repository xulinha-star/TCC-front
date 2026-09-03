import { Badge, Card, PageTitle } from "../components/ui.jsx";

export function Health() {
  return (
    <>
      <PageTitle title="Informações de saúde" subtitle="Dados importantes para o acompanhamento da Dona Maria." action={<button className="primary">+ Adicionar informação</button>} />
      <div className="health-grid">
        <Card>
          <h2>Resumo do perfil</h2>
          <div className="health-photo-row"><div className="elder-photo large">MC</div><div><strong>Maria da Silva Costa</strong><p>78 anos · Tipo sanguíneo O+</p></div></div>
          <hr />
          <dl><dt>Alergias</dt><dd>Penicilina</dd><dt>Contato de emergência</dt><dd>João Costa · (11) 99999-9999</dd><dt>Plano de saúde</dt><dd>Particular</dd></dl>
          <button className="outline wide">Editar informações</button>
        </Card>
        <div>
          <Card>
            <div className="section-heading"><div><h2>Condições de saúde</h2><p>Condições acompanhadas</p></div><button className="text-button">Editar</button></div>
            <div className="health-tags"><Badge kind="danger">Hipertensão</Badge><Badge kind="warning">Diabetes tipo 2</Badge></div>
          </Card>
          <Card>
            <div className="section-heading"><div><h2>Observações importantes</h2></div><button className="text-button">Editar</button></div>
            <p className="note">Dona Maria possui boa autonomia. Em caso de tontura ou mal-estar após a administração, entrar em contato com o Dr. Ricardo Almeida.</p>
            <small>Atualizado em 12 de agosto de 2026</small>
          </Card>
        </div>
      </div>
    </>
  );
}
