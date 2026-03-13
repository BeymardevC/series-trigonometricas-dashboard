function Register({
  registro,
  setRegistro,
  registrar,
  setVista,
  mensaje,
  error,
}) {
  return (
    <div className="page">
      <div className="auth-box">
        <h1 className="main-title">Registro</h1>

        <input
          className="input"
          placeholder="Nombre"
          value={registro.nombre}
          onChange={(e) =>
            setRegistro({ ...registro, nombre: e.target.value })
          }
        />

        <input
          className="input"
          placeholder="Correo"
          value={registro.email}
          onChange={(e) =>
            setRegistro({ ...registro, email: e.target.value })
          }
        />

        <input
          className="input"
          type="password"
          placeholder="Contraseña"
          value={registro.password}
          onChange={(e) =>
            setRegistro({ ...registro, password: e.target.value })
          }
        />

        <button className="button" onClick={registrar}>
          Registrarme
        </button>

        <p className="link-text">
          ¿Ya tienes cuenta?{" "}
          <span className="link" onClick={() => setVista("login")}>
            Inicia sesión
          </span>
        </p>

        {mensaje && <p className="success">{mensaje}</p>}
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default Register;