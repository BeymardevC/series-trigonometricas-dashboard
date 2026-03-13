function Login({ login, setLogin, iniciarSesion, setVista, mensaje, error }) {
  return (
    <div className="page">
      <div className="auth-box">
        <h1 className="main-title">Login</h1>

        <input
          className="input"
          placeholder="Correo"
          value={login.email}
          onChange={(e) => setLogin({ ...login, email: e.target.value })}
        />

        <input
          className="input"
          type="password"
          placeholder="Contraseña"
          value={login.password}
          onChange={(e) => setLogin({ ...login, password: e.target.value })}
        />

        <button className="button" onClick={iniciarSesion}>
          Iniciar sesión
        </button>

        <p className="link-text">
          ¿No tienes cuenta?{" "}
          <span className="link" onClick={() => setVista("register")}>
            Regístrate
          </span>
        </p>

        {mensaje && <p className="success">{mensaje}</p>}
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default Login;