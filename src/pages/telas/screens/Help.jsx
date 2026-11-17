import { useState } from "react";
import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { dataHora } from "../format.js";
import { Badge, Card, PageTitle } from "../components/ui.jsx";

// Explicação simples de cada parte do site
const guia = [
  { page: "dashboard", icon: "⌂", title: "Visão geral", text: "Mostra o resumo do dia do idoso selecionado: quantos medicamentos já foram retirados, quais estão pendentes, quais estão acabando e o que precisa da sua atenção. Se você cuida de mais de um idoso, troque pela caixa de seleção no topo." },
  { page: "elders", icon: "♙", title: "Idosos", text: "Cadastre as pessoas que você acompanha com nome, idade, peso, altura, condições de saúde e foto. Clique em \"Ver perfil\" para ver e editar os dados. A lixeira apaga o idoso junto com os medicamentos, horários e alertas dele." },
  { page: "medications", icon: "⊞", title: "Medicamentos", text: "Cadastre os remédios do idoso com nome, dosagem, quantidade e horário. O lápis edita e o × exclui. Quando restam 10 unidades ou menos, o remédio aparece como \"Estoque baixo\"." },
  { page: "schedule", icon: "◷", title: "Rotina e horários", text: "Monte a rotina: escolha o medicamento (ou cadastre um novo ali mesmo), o horário, os dias da semana e o dispensador que vai liberar o remédio. A lixeira apaga um horário que não é mais usado. A tela mostra o próximo horário de hoje e quanto tempo falta." },
  { page: "dispenser", icon: "▣", title: "Dispensador", text: "Mostra se o dispensador está funcionando, a última leitura, o peso atual e quanto resta de cada medicamento. O dispensador aparece aqui depois que você cria um horário." },
  { page: "history", icon: "≡", title: "Histórico", text: "Lista as retiradas registradas pelo dispensador. Use os filtros para ver só as retiradas no horário, as atrasadas (mais de 30 minutos) ou as não confirmadas." },
  { page: "alerts", icon: "♧", title: "Alertas", text: "Avisos importantes, como remédio não retirado ou estoque acabando. O × marca o alerta como lido. O número vermelho no menu mostra quantos alertas ainda não foram lidos." },
  { page: "health", icon: "♡", title: "Saúde", text: "Resumo de saúde do idoso: peso, altura, IMC, condições e medicamentos em uso. Use \"Editar informações\" para atualizar os dados." },
  { page: "settings", icon: "⚙", title: "Configurações", text: "Edite o seu perfil de cuidador: foto, nome, e-mail, telefone e senha. Também é lá que você escolhe entre o modo claro e o modo escuro." },
];

// Problemas comuns e como resolver
const problemas = [
  { q: "Aparece \"Não foi possível conectar ao servidor\"", a: "O site não está conseguindo falar com o servidor do MONI. Confira sua internet e clique em \"Verificar agora\" acima. Se o servidor aparecer como fora do ar, ele precisa ser ligado (na pasta TCC-back, rode npm start) ou aguarde alguns minutos e tente de novo." },
  { q: "A tela fica só em \"Carregando...\" ou os dados não aparecem", a: "Recarregue a página apertando Ctrl + Shift + R. Se continuar, use o \"Verificar agora\" para descobrir se o problema é na internet, no servidor ou no banco de dados." },
  { q: "Não consigo entrar na minha conta", a: "Confira se o e-mail está certo e se a senha foi digitada com as letras maiúsculas e minúsculas corretas. Se ainda não tem conta, clique em \"Cadastre-se\" na tela de login." },
  { q: "A foto não é enviada", a: "A imagem precisa ser JPG, PNG ou GIF e ter até 5MB. Fotos tiradas com o celular às vezes são maiores; diminua o tamanho antes de enviar." },
  { q: "Não aparece nenhum idoso", a: "Cada conta vê apenas os idosos que ela mesma cadastrou. Vá em \"Idosos\" e clique em \"+ Adicionar idoso\"." },
  { q: "O dispensador aparece como \"Sem dispensador\"", a: "O dispensador é ligado ao idoso quando você cria um horário. Vá em \"Rotina e horários\" e clique em \"+ Novo horário\"." },
  { q: "Excluí um idoso ou medicamento sem querer", a: "A exclusão não pode ser desfeita. Será preciso cadastrar de novo. Por isso o site sempre pede confirmação antes de excluir." },
  { q: "Um alerta sumiu", a: "Quando você clica no × ou em \"Marcar todos como lidos\", o alerta fica escondido apenas neste navegador. Em outro computador ele aparece de novo." },
];

const assuntos = ["Login ou cadastro", "Idosos", "Medicamentos", "Rotina e horários", "Dispensador", "Histórico", "Alertas", "Saúde", "Configurações", "Outro"];

function Diagnostico({ user }) {
  const [resultado, setResultado] = useState(null);
  const [testando, setTestando] = useState(false);

  const verificar = async () => {
    setTestando(true);
    const internet = navigator.onLine;
    const servidor = await api.ping();
    let banco = false;
    if (servidor) {
      try {
        await api.usuarios.buscar(user.id);
        banco = true;
      } catch {
        banco = false;
      }
    }
    setResultado({ internet, servidor, banco });
    setTestando(false);
  };

  const itens = resultado && [
    ["Internet", resultado.internet, "Seu computador parece estar sem internet. Verifique o Wi-Fi ou o cabo."],
    ["Servidor do MONI", resultado.servidor, "O servidor não respondeu. Ele precisa ser ligado (npm start na pasta TCC-back)."],
    ["Banco de dados", resultado.banco, resultado.servidor ? "O servidor respondeu, mas o banco de dados não. Confira a conexão com o MySQL." : "Não foi possível testar porque o servidor está fora do ar."],
  ];
  const tudoOk = resultado && resultado.internet && resultado.servidor && resultado.banco;

  return (
    <Card>
      <div className="section-heading">
        <div><h2>Algo não está funcionando?</h2><p>Faça um teste rápido para descobrir onde está o problema.</p></div>
        <button className="primary" onClick={verificar} disabled={testando}>{testando ? "Verificando..." : "Verificar agora"}</button>
      </div>
      {resultado && (
        <div className="diagnostic">
          {itens.map(([nome, ok, dica]) => (
            <div className="diagnostic-row" key={nome}>
              <span className={`alert-symbol ${ok ? "info" : "danger"}`}>{ok ? "✓" : "!"}</span>
              <div><strong>{nome}</strong><p>{ok ? "Funcionando normalmente." : dica}</p></div>
              <Badge kind={ok ? "success" : "danger"}>{ok ? "OK" : "Com problema"}</Badge>
            </div>
          ))}
          <p className={tudoOk ? "form-success" : "form-error"}>
            {tudoOk ? "Está tudo funcionando. Se o problema continuar, recarregue a página ou fale com o suporte abaixo." : "Encontramos um problema. Siga a dica acima ou fale com o suporte."}
          </p>
        </div>
      )}
    </Card>
  );
}

function Suporte({ user }) {
  const [form, setForm] = useState({ assunto: "", descricao: "" });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const { data: chamados, loading, error, reload } = useApi(() => api.suporte.listar(user.id), [user.id]);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const enviar = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      await api.suporte.cadastrar({ id_usuario: user.id, sup_assunto: form.assunto, sup_descricao: form.descricao });
      setForm({ assunto: "", descricao: "" });
      setStatus({ ok: true, text: "Recebemos sua mensagem! Acompanhe o andamento em \"Seus chamados\"." });
      reload();
    } catch (err) {
      setStatus({ ok: false, text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="help-support">
      <Card>
        <form className="settings-form" onSubmit={enviar}>
          <div><h2>Fale com o suporte</h2><p className="muted">Conte o que aconteceu e em qual parte do site. Quanto mais detalhes, mais rápido conseguimos ajudar.</p></div>
          <label>Assunto
            <select name="assunto" value={form.assunto} onChange={change} required>
              <option value="" disabled>Selecione</option>
              {assuntos.map((assunto) => <option key={assunto}>{assunto}</option>)}
            </select>
          </label>
          <label>Descreva o problema<textarea name="descricao" value={form.descricao} onChange={change} required placeholder="Ex.: cliquei em Salvar medicamento e apareceu uma mensagem de erro..." /></label>
          {status && <p className={status.ok ? "form-success" : "form-error"}>{status.text}</p>}
          <div className="modal-actions"><button className="primary" disabled={sending}>{sending ? "Enviando..." : "Enviar mensagem"}</button></div>
        </form>
      </Card>
      <Card>
        <h2>Seus chamados</h2>
        <p className="muted">Mensagens que você já enviou ao suporte.</p>
        <div className="tickets">
          {error && <p className="form-error">{error}</p>}
          {loading && !chamados && <p className="muted">Carregando...</p>}
          {chamados?.map((chamado) => (
            <div className="ticket" key={chamado.id}>
              <div><strong>{chamado.assunto}</strong><Badge kind={chamado.status === "Resolvido" ? "success" : "warning"}>{chamado.status}</Badge></div>
              <p>{chamado.descricao}</p>
              <small>#{chamado.id} · {dataHora(chamado.dataHora)}</small>
            </div>
          ))}
          {chamados && !chamados.length && <p className="muted">Você ainda não enviou nenhuma mensagem.</p>}
        </div>
      </Card>
    </div>
  );
}

export function Help({ user, setPage }) {
  return (
    <>
      <PageTitle title="Central de ajuda" subtitle="Aprenda a usar o MONI e resolva problemas rapidamente." />

      <h2 className="help-section-title">Como usar o MONI</h2>
      <div className="help-guide">
        {guia.map((item) => (
          <Card className="help-guide-card" key={item.page}>
            <span className="help-icon" aria-hidden="true">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <button className="text-button" onClick={() => setPage(item.page)}>Ir para {item.title} →</button>
          </Card>
        ))}
      </div>

      <h2 className="help-section-title">Suporte</h2>
      <Diagnostico user={user} />

      <Card className="help-faq">
        <h2>Problemas comuns</h2>
        <p className="muted">Clique em uma pergunta para ver a solução.</p>
        {problemas.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </Card>

      <Suporte user={user} />
    </>
  );
}
