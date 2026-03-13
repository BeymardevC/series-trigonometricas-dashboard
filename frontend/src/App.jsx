import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import Login from "./components/Login";
import Register from "./components/Register";
import Header from "./components/Header";
import CalculoForm from "./components/CalculoForm";
import ResultadoCard from "./components/ResultadoCard";
import Dashboard from "./components/Dashboard";
import HistorialTable from "./components/HistorialTable";
import FuncionesGraficos from "./components/FuncionesGraficos";
import GraficoAleatorio from "./components/GraficoAleatorio";

function App() {
  const [vista, setVista] = useState("login");
  const [usuario, setUsuario] = useState(
    JSON.parse(localStorage.getItem("usuario")) || null
  );

  const [registro, setRegistro] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [formCalculo, setFormCalculo] = useState({
    x: "",
    n: "",
    iteraciones: "",
    tipo: "seno",
  });

  const [resultado, setResultado] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarHistorial = async (usuarioId) => {
    try {
      const res = await axios.get(`/api/historial/${usuarioId}`);
      setHistorial(res.data);
    } catch (err) {
      console.error("Error al cargar historial:", err);
    }
  };

  useEffect(() => {
    if (usuario) {
      setVista("panel");
      cargarHistorial(usuario.id);
    }
  }, [usuario]);

  const registrar = async () => {
    setMensaje("");
    setError("");

    if (!registro.nombre || !registro.email || !registro.password) {
      setError("Completa todos los campos del registro.");
      return;
    }

    try {
      const res = await axios.post("/api/register", registro);
      setMensaje(res.data.mensaje);
      setVista("login");
      setRegistro({ nombre: "", email: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.error || "Error al registrar usuario.");
    }
  };

  const iniciarSesion = async () => {
    setMensaje("");
    setError("");

    if (!login.email || !login.password) {
      setError("Completa correo y contraseña.");
      return;
    }

    try {
      const res = await axios.post("/api/login", login);
      setUsuario(res.data.usuario);
      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
      setLogin({ email: "", password: "" });
      setMensaje("");
    } catch (err) {
      setError(err.response?.data?.error || "Error al iniciar sesión.");
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
    setResultado(null);
    setHistorial([]);
    setMensaje("");
    setError("");
    setVista("login");
  };

  const calcular = async () => {
    setMensaje("");
    setError("");

    if (
      formCalculo.x === "" ||
      formCalculo.n === "" ||
      formCalculo.iteraciones === ""
    ) {
      setError("Completa todos los campos del cálculo.");
      return;
    }

    if (Number(formCalculo.n) <= 0) {
      setError("El número de términos debe ser mayor a 0.");
      return;
    }

    if (Number(formCalculo.iteraciones) <= 0) {
      setError("El número de iteraciones debe ser mayor a 0.");
      return;
    }

    try {
      const payload = {
        usuario_id: usuario.id,
        x: Number(formCalculo.x),
        n: Number(formCalculo.n),
        iteraciones: Number(formCalculo.iteraciones),
        tipo: formCalculo.tipo,
      };

      const res = await axios.post("/api/calcular", payload);

      setResultado(res.data.calculo);
      setMensaje(res.data.mensaje);
      await cargarHistorial(usuario.id);

      setFormCalculo({
        x: "",
        n: "",
        iteraciones: "",
        tipo: "seno",
      });
    } catch (err) {
      setError(err.response?.data?.error || "Error al calcular.");
    }
  };

  if (!usuario && vista === "login") {
    return (
      <Login
        login={login}
        setLogin={setLogin}
        iniciarSesion={iniciarSesion}
        setVista={setVista}
        mensaje={mensaje}
        error={error}
      />
    );
  }

  if (!usuario && vista === "register") {
    return (
      <Register
        registro={registro}
        setRegistro={setRegistro}
        registrar={registrar}
        setVista={setVista}
        mensaje={mensaje}
        error={error}
      />
    );
  }

  return (
    <div className="page">
      <div className="container">
        <Header usuario={usuario} cerrarSesion={cerrarSesion} />

        <CalculoForm
          formCalculo={formCalculo}
          setFormCalculo={setFormCalculo}
          calcular={calcular}
          mensaje={mensaje}
          error={error}
        />

        {resultado && <ResultadoCard resultado={resultado} />}

        <Dashboard historial={historial} />

        <FuncionesGraficos historial={historial} />
        <GraficoAleatorio />

        <HistorialTable historial={historial} />
      </div>
    </div>
  );
}

export default App;