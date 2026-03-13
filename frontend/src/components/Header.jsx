function Header({ usuario, cerrarSesion }) {
  return (
    <div className="header">
      <div>
        <h1 className="main-title">CLIENTE SERVIDOR</h1>
        <p className="subtitle">
          Bienvenido, <strong>{usuario.nombre}</strong> | ID de usuario:{" "}
          <strong>{usuario.id}</strong>
        </p>
      </div>

      <button className="logout-button" onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Header;