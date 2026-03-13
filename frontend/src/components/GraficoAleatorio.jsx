import { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
);

function calcularValor(tipo, x) {
  if (tipo === "seno") return Math.sin(x);
  if (tipo === "coseno") return Math.cos(x);

  const valor = Math.tan(x);
  if (!Number.isFinite(valor) || Math.abs(valor) > 50) return null;
  return valor;
}

function colorPorSerie(tipo) {
  if (tipo === "seno") return "#2563eb";
  if (tipo === "coseno") return "#16a34a";
  return "#dc2626";
}

function tituloPorSerie(tipo) {
  if (tipo === "seno") return "Seno";
  if (tipo === "coseno") return "Coseno";
  return "Tangente";
}

function generarPuntosAleatorios(tipo, cantidad, minX, maxX) {
  const puntos = [];

  for (let i = 0; i < cantidad; i++) {
    const x = Math.random() * (maxX - minX) + minX;
    const y = calcularValor(tipo, x);

    puntos.push({
      x,
      y,
    });
  }

  return puntos.sort((a, b) => a.x - b.x);
}

function GraficoAleatorio() {
  const [tipo, setTipo] = useState("seno");
  const [cantidad, setCantidad] = useState(20);
  const [minX, setMinX] = useState(0);
  const [maxX, setMaxX] = useState(10);
  const [semilla, setSemilla] = useState(0);
  const [error, setError] = useState("");

  const puntos = useMemo(() => {
    return generarPuntosAleatorios(
      tipo,
      Number(cantidad),
      Number(minX),
      Number(maxX)
    );
  }, [tipo, cantidad, minX, maxX, semilla]);

  const generar = () => {
    setError("");

    if (Number(cantidad) <= 0) {
      setError("La cantidad de puntos debe ser mayor a 0.");
      return;
    }

    if (Number(minX) >= Number(maxX)) {
      setError("El valor mínimo de x debe ser menor que el valor máximo.");
      return;
    }

    setSemilla((prev) => prev + 1);
  };

  const nombreSerie = tituloPorSerie(tipo);
  const color = colorPorSerie(tipo);

  const data = {
    labels: puntos.map((p) => p.x.toFixed(2)),
    datasets: [
      {
        label: `${nombreSerie} - puntos aleatorios`,
        data: puntos.map((p) => p.y),
        borderColor: color,
        backgroundColor: color,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2,
        tension: 0.2,
        spanGaps: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `Comportamiento de ${nombreSerie} con puntos aleatorios`,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const y = context.raw;
            if (y === null) return "Valor fuera de rango";
            return `${nombreSerie}: ${Number(y).toFixed(8)}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Valores de x",
        },
      },
      y: {
        title: {
          display: true,
          text: "Valor de la función",
        },
      },
    },
  };

  return (
    <div className="card">
      <div className="dashboard-header">
        <div>
          <h2>Gráfico con puntos aleatorios</h2>
          <p className="dashboard-subtitle">
            Genera múltiples puntos de una sola vez para observar el
            comportamiento de la función.
          </p>
        </div>
      </div>

      <div className="random-grid">
        <div>
          <label className="dashboard-label">Serie</label>
          <select
            className="dashboard-select"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="seno">Seno</option>
            <option value="coseno">Coseno</option>
            <option value="tangente">Tangente</option>
          </select>
        </div>

        <div>
          <label className="dashboard-label">Cantidad de puntos</label>
          <input
            className="input"
            type="number"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />
        </div>

        <div>
          <label className="dashboard-label">x mínimo</label>
          <input
            className="input"
            type="number"
            value={minX}
            onChange={(e) => setMinX(e.target.value)}
          />
        </div>

        <div>
          <label className="dashboard-label">x máximo</label>
          <input
            className="input"
            type="number"
            value={maxX}
            onChange={(e) => setMaxX(e.target.value)}
          />
        </div>
      </div>

      <button className="button" onClick={generar}>
        Generar puntos aleatorios
      </button>

      {error && <p className="error">{error}</p>}

      <div className="dashboard-summary">
        <div className="summary-box">
          <span className="summary-label">Serie actual</span>
          <span className="summary-value">{nombreSerie}</span>
        </div>

        <div className="summary-box">
          <span className="summary-label">Cantidad generada</span>
          <span className="summary-value">{cantidad}</span>
        </div>

        <div className="summary-box">
          <span className="summary-label">Rango</span>
          <span className="summary-value">
            {minX} a {maxX}
          </span>
        </div>
      </div>

      <div className="chart-container">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default GraficoAleatorio;