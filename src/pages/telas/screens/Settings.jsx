import { useState } from "react";
import { api } from "../../../services/api.js";
import { Card, PageTitle, UserAvatar } from "../components/ui.jsx";

// Mensagem de sucesso/erro que aparece embaixo de cada formulário
function Feedback({ status }) {
  if (!status) return null;
  return <p className={status.ok ? "form-success" : "form-error"}>{status.text}</p>;
}

export function Settings({ user, updateUser, theme, setTheme }) {
  const [form, setForm] = useState({ nome: user.nome || "", email: user.email || "", telefone: user.telefone || "" });
  const [senha, setSenha] = useState({ nova: "", confirmar: "" });
  const [status, setStatus] = useState({}); // { perfil, senha, foto }
  const [sending, setSending] = useState("");

  const dadosAtuais = () => ({ usu_nome: form.nome, usu_email: form.email, usu_telefone: form.telefone });

  const salvarPerfil = async (event) => {
    event.preventDefault();
    setSending("perfil");
    setStatus({ ...status, perfil: null });
    try {
      await api.usuarios.editar(user.id, dadosAtuais());
      updateUser({ nome: form.nome, email: form.email, telefone: form.telefone });
      setStatus({ ...status, perfil: { ok: true, text: "Dados atualizados com sucesso!" } });
    } catch (err) {
      setStatus({ ...status, perfil: { ok: false, text: err.message } });
    } finally {
      setSending("");
    }
  };

  const salvarSenha = async (event) => {
    event.preventDefault();
    if (senha.nova !== senha.confirmar) {
      return setStatus({ ...status, senha: { ok: false, text: "As senhas não são iguais." } });
    }
    setSending("senha");
    setStatus({ ...status, senha: null });
    try {
      // Envia os dados já salvos do usuário junto, para não apagar nada
      await api.usuarios.editar(user.id, {
        usu_nome: user.nome,
        usu_email: user.email,
        usu_telefone: user.telefone,
        usu_senha: senha.nova,
      });
      setSenha({ nova: "", confirmar: "" });
      setStatus({ ...status, senha: { ok: true, text: "Senha alterada com sucesso!" } });
    } catch (err) {
      setStatus({ ...status, senha: { ok: false, text: err.message } });
    } finally {
      setSending("");
    }
  };

  const enviarFoto = async (event) => {
    const arquivo = event.target.files[0];
    event.target.value = "";
    if (!arquivo) return;
    setSending("foto");
    setStatus({ ...status, foto: null });
    try {
      const { foto } = await api.usuarios.enviarFoto(user.id, arquivo);
      updateUser({ foto });
      setStatus({ ...status, foto: { ok: true, text: "Foto atualizada!" } });
    } catch (err) {
      setStatus({ ...status, foto: { ok: false, text: err.message } });
    } finally {
      setSending("");
    }
  };

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <>
      <PageTitle title="Configurações" subtitle="Edite seu perfil de cuidador e as preferências do aplicativo." />
      <div className="settings-grid">
        <div className="settings-column">
          <Card className="settings-photo">
            <h2>Foto de perfil</h2>
            <UserAvatar user={user} className="xl" />
            <strong>{user.nome}</strong>
            <small>Cuidador(a)</small>
            <label className={`outline file-button ${sending === "foto" ? "disabled" : ""}`}>
              {sending === "foto" ? "Enviando..." : "Trocar foto"}
              <input type="file" accept="image/png,image/jpeg,image/gif" onChange={enviarFoto} disabled={sending === "foto"} hidden />
            </label>
            <small>JPG, PNG ou GIF de até 5MB.</small>
            <Feedback status={status.foto} />
          </Card>

          <Card>
            <h2>Aparência</h2>
            <p className="muted">Escolha como o MONI aparece para você.</p>
            <div className="theme-options">
              <button type="button" className={theme === "light" ? "selected" : ""} onClick={() => setTheme("light")} aria-pressed={theme === "light"}>
                <span className="theme-preview light" aria-hidden="true"></span>☀ Modo claro
              </button>
              <button type="button" className={theme === "dark" ? "selected" : ""} onClick={() => setTheme("dark")} aria-pressed={theme === "dark"}>
                <span className="theme-preview dark" aria-hidden="true"></span>☾ Modo escuro
              </button>
            </div>
          </Card>
        </div>

        <div className="settings-column">
          <Card>
            <form className="settings-form" onSubmit={salvarPerfil}>
              <div><h2>Dados pessoais</h2><p className="muted">As mesmas informações usadas no seu cadastro.</p></div>
              <label>Nome completo<input name="nome" value={form.nome} onChange={change} required /></label>
              <label>E-mail<input type="email" name="email" value={form.email} onChange={change} required /></label>
              <label>Telefone<input name="telefone" value={form.telefone} onChange={change} placeholder="(00) 00000-0000" /></label>
              <Feedback status={status.perfil} />
              <div className="modal-actions"><button className="primary" disabled={sending === "perfil"}>{sending === "perfil" ? "Salvando..." : "Salvar alterações"}</button></div>
            </form>
          </Card>

          <Card>
            <form className="settings-form" onSubmit={salvarSenha}>
              <div><h2>Alterar senha</h2><p className="muted">Use pelo menos 6 caracteres.</p></div>
              <div className="form-grid">
                <label>Nova senha<input type="password" minLength={6} value={senha.nova} onChange={(event) => setSenha({ ...senha, nova: event.target.value })} required /></label>
                <label>Confirmar nova senha<input type="password" minLength={6} value={senha.confirmar} onChange={(event) => setSenha({ ...senha, confirmar: event.target.value })} required /></label>
              </div>
              <Feedback status={status.senha} />
              <div className="modal-actions"><button className="primary" disabled={sending === "senha"}>{sending === "senha" ? "Salvando..." : "Alterar senha"}</button></div>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}
