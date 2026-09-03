import { useState } from "react";
import { Logo } from "../components/Logo.jsx";

export function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);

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
        <form className="login-card" onSubmit={(event) => { event.preventDefault(); onLogin(); }}>
          <div>
            <p className="eyebrow teal">ACESSO SEGURO</p>
            <h2>Boas-vindas!</h2>
            <p className="muted">Entre para acompanhar o cuidado.</p>
          </div>
          <label>E-mail<input type="email" placeholder="seuemail@exemplo.com" defaultValue="ana.cuidadora@email.com" required /></label>
          <label>
            Senha
            <div className="password">
              <input type={showPassword ? "text" : "password"} defaultValue="12345678" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar senha">{showPassword ? "◉" : "○"}</button>
            </div>
          </label>
          <div className="form-row">
            <label className="check"><input type="checkbox" defaultChecked /> Lembrar de mim</label>
            <a href="#recuperar">Esqueci minha senha</a>
          </div>
          <button className="primary wide" type="submit">Entrar <span>→</span></button>
          <p className="signup">Ainda não possui conta? <a href="#cadastro">Cadastre-se</a></p>
        </form>
      </section>
    </main>
  );
}
