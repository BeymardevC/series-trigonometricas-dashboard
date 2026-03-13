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

function construirConfig(datos, titulo, colorLinea) {
  const datosOrdenados = [...datos]
    .filter(
      (item) =>
        item &&
        Number.isFinite(Number(item.id)) &&
        Number.isFinite(Number(item.x)) &&
        Number.isFinite(Number(item.n)) &&
        Number.isFinite(Number(item.iteraciones)) &&
        Number.isFinite(Number(item.resultado)) &&
        Number.isFinite(Number(item.real)) &&
        Number.isFinite(Number(item.error))
    )
    .sort((a, b) => a.id - b.id);

  const labels = datosOrdenados.map(
    (item) => `ID ${item.id} | x=${item.x} | n=${item.n} | it=${item.iteraciones}`
  );

  const puntosResultado = datosOrdenados.map((item) => {
    const valor = Number(item.resultado);

    if (!Number.isFinite(valor)) {
      return null;
    }

    if (titulo.toLowerCase().includes("tangente") && Math.abs(valor) > 50) {
      return null;
    }

    return valor;
  });

  const puntosReal = datosOrdenados.map((item) => {
    const valor = Number(item.real);

    if (!Number.isFinite(valor)) {
      return null;
    }

    if (titulo.toLowerCase().includes("tangente") && Math.abs(valor) > 50) {
      return null;
    }

    return valor;
  });

  return {
    data: {
      labels,
      datasets: [
        {
          label: `${titulo} - Aproximado`,
          data: puntosResultado,
          borderColor: colorLinea,
          backgroundColor: colorLinea,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2,
          tension: 0.25,
          spanGaps: false,
        },
        {
          label: `${titulo} - Real`,
          data: puntosReal,
          borderColor: "#111827",
          backgroundColor: "#111827",
          pointRadius: 3,
          pointHoverRadius: 5,
          borderWidth: 2,
          tension: 0.25,
          spanGaps: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top",
        },
        title: {
          display: true,
          text: titulo,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const value = context.raw;
              if (value === null) return "Valor fuera de rango";
              return `${context.dataset.label}: ${Number(value).toFixed(8)}`;
            },
            afterLabel: function (context) {
              const item = datosOrdenados[context.dataIndex];
              return `x=${item.x} | n=${item.n} | iteraciones=${item.iteraciones} | error=${Number(
                item.error
              ).toExponential(4)}`;
            },
          },
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Cálculos registrados",
          },
        },
        y: {
          title: {
            display: true,
            text: "Resultado",
          },
        },
      },
    },
  };
}

function FuncionesGraficos({ historial }) {
  const datosSeno = historial.filter((item) => item.tipo === "seno");
  const datosCoseno = historial.filter((item) => item.tipo === "coseno");
  const datosTangente = historial.filter((item) => item.tipo === "tangente");

  const seno = construirConfig(datosSeno, "Gráfico Seno", "#2563eb");
  const coseno = construirConfig(datosCoseno, "Gráfico Coseno", "#16a34a");
  const tangente = construirConfig(datosTangente, "Gráfico Tangente", "#dc2626");

  return (
    <div className="card">
      <h2>Gráficos matemáticos</h2>
      <p className="dashboard-subtitle">
        Estos gráficos comparan el valor aproximado con el valor real en cada cálculo guardado.
      </p>

      <div className="chart-block">
        <h3 className="chart-title">Seno</h3>
        {datosSeno.length > 0 ? (
          <div className="chart-container">
            <Line data={seno.data} options={seno.options} />
          </div>
        ) : (
          <p>No hay datos de seno para mostrar.</p>
        )}
      </div>

      <div className="chart-block">
        <h3 className="chart-title">Coseno</h3>
        {datosCoseno.length > 0 ? (
          <div className="chart-container">
            <Line data={coseno.data} options={coseno.options} />
          </div>
        ) : (
          <p>No hay datos de coseno para mostrar.</p>
        )}
      </div>

      <div className="chart-block">
        <h3 className="chart-title">Tangente</h3>
        {datosTangente.length > 0 ? (
          <div className="chart-container">
            <Line data={tangente.data} options={tangente.options} />
          </div>
        ) : (
          <p>No hay datos de tangente para mostrar.</p>
        )}
      </div>
    </div>
  );
}

export default FuncionesGraficos;