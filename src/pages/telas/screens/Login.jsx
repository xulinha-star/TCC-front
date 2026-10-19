import { useState } from "react";
import { api } from "../../../services/api.js";
import { Logo } from "../components/Logo.jsx";

export function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [signup, setSignup] = useState(false);
  const [form, setForm] = useState({ nome: "", telefone: "", email: "", senha: "", lembrar: true });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const change = (event) => {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      if (signup) {
        await api.cadastrarUsuario({
          usu_nome: form.nome,
          usu_email: form.email,
          usu_senha: form.senha,
          usu_telefone: form.telefone,
        });
      }
      const usuario = await api.login(form.email, form.senha);
      onLogin(usuario, form.lembrar);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-brand">
        <Logo />
        <div className="brand-copy">
          <p className="eyebrow">Monitoramento Online de Idosos</p>
          <h1>Cuidado conectado,<br />rotina mais tranquila.</h1>
          <p>Acompanhe a rotina medicamentosa de quem você ama, onde estiver.</p>
        </div>
        <div className="medicine-orbit" aria-hidden="true"><span>+</span><i></i><b></b></div>
        <p className="brand-footer">MONI · Tecnologia a serviço do cuidado</p>
      </section>
      <section className="login-form-area">
        <form className="login-card" onSubmit={submit}>
          <div>
            <p className="eyebrow teal">{signup ? "NOVA CONTA" : "ACESSO SEGURO"}</p>
            <h2>{signup ? "Crie sua conta" : "Boas-vindas!"}</h2>
            <p className="muted">{signup ? "Preencha seus dados para começar." : "Entre para acompanhar o cuidado."}</p>
          </div>
          {signup && (
            <>
              <label>Nome completo<input name="nome" value={form.nome} onChange={change} placeholder="Seu nome" required /></label>
              <label>Telefone<input name="telefone" value={form.telefone} onChange={change} placeholder="(00) 00000-0000" /></label>
            </>
          )}
          <label>E-mail<input type="email" name="email" value={form.email} onChange={change} placeholder="seuemail@exemplo.com" required /></label>
          <label>
            Senha
            <div className="password">
              <input type={showPassword ? "text" : "password"} name="senha" value={form.senha} onChange={change} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar senha">{showPassword ? "◉" : "○"}</button>
            </div>
          </label>
          {!signup && (
            <div className="form-row">
              <label className="check"><input type="checkbox" name="lembrar" checked={form.lembrar} onChange={change} /> Lembrar de mim</label>
              <a href="#recuperar">Esqueci minha senha</a>
            </div>
          )}
          {error && <p className="form-error">{error}</p>}
          <button className="primary wide" type="submit" disabled={sending}>
            {sending ? "Aguarde..." : signup ? "Cadastrar" : "Entrar"} <span>→</span>
          </button>
          <p className="signup">
            {signup ? "Já possui conta? " : "Ainda não possui conta? "}
            <a href={signup ? "#login" : "#cadastro"} onClick={(event) => { event.preventDefault(); setSignup(!signup); setError(""); }}>
              {signup ? "Entrar" : "Cadastre-se"}
            </a>
          </p>
        </form>
      </section>
    </main>
  );
}
