function Login() {
  return (
    <div className="login">
      <h1>MONI</h1>

      <p>Monitoramento Online de Idosos</p>

      <input
        type="email"
        placeholder="E-mail"
      />

      <input
        type="password"
        placeholder="Senha"
      />

      <button>
        Entrar
      </button>
    </div>
  )
}

export default Login