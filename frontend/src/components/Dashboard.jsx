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

function Dashboard({ historial }) {
  const [filtroSerie, setFiltroSerie] = useState("todas");

  const historialFiltrado = useMemo(() => {
    const ordenado = [...historial];

    const base =
      filtroSerie === "todas"
        ? ordenado
        : ordenado.filter((item) => item.tipo === filtroSerie);

    return base.filter(
      (item) =>
        item &&
        item.tipo &&
        Number.isFinite(Number(item.resultado)) &&
        Number.isFinite(Number(item.real)) &&
        Number.isFinite(Number(item.error)) &&
        Number.isFinite(Number(item.iteraciones))
    );
  }, [historial, filtroSerie]);

  const nombreSerie =
    filtroSerie === "todas"
      ? "Todas las series"
      : filtroSerie.charAt(0).toUpperCase() + filtroSerie.slice(1);

  const datosPorIteraciones = useMemo(() => {
    return [...historialFiltrado].sort(
      (a, b) => Number(a.iteraciones) - Number(b.iteraciones)
    );
  }, [historialFiltrado]);

  const datosErrorVsIteraciones = {
    labels: datosPorIteraciones.map(
      (item) => `It ${item.iteraciones} | ID ${item.id}`
    ),
    datasets: [
      {
        label: `Error vs Iteraciones - ${nombreSerie}`,
        data: datosPorIteraciones.map((item) => Number(item.error)),
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        pointBackgroundColor: "#2563eb",
        pointBorderColor: "#2563eb",
        pointRadius: 4,
        borderWidth: 3,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const datosResultadoVsIteraciones = {
    labels: datosPorIteraciones.map(
      (item) => `It ${item.iteraciones} | ID ${item.id}`
    ),
    datasets: [
      {
        label: `Resultado aproximado - ${nombreSerie}`,
        data: datosPorIteraciones.map((item) => Number(item.resultado)),
        borderColor: "#16a34a",
        backgroundColor: "rgba(22, 163, 74, 0.12)",
        pointBackgroundColor: "#16a34a",
        pointBorderColor: "#16a34a",
        pointRadius: 4,
        borderWidth: 3,
        tension: 0.35,
      },
      {
        label: `Valor real - ${nombreSerie}`,
        data: datosPorIteraciones.map((item) => Number(item.real)),
        borderColor: "#dc2626",
        backgroundColor: "rgba(220, 38, 38, 0.12)",
        pointBackgroundColor: "#dc2626",
        pointBorderColor: "#dc2626",
        pointRadius: 4,
        borderWidth: 3,
        tension: 0.35,
      },
    ],
  };

  const datosErrorPorCalculo = {
    labels: historialFiltrado.map(
      (item) => `ID ${item.id} | n=${item.n} | it=${item.iteraciones}`
    ),
    datasets: [
      {
        label: `Error por cálculo - ${nombreSerie}`,
        data: historialFiltrado.map((item) => Number(item.error)),
        borderColor: "#7c3aed",
        backgroundColor: "rgba(124, 58, 237, 0.15)",
        pointBackgroundColor: "#7c3aed",
        pointBorderColor: "#7c3aed",
        pointRadius: 4,
        borderWidth: 3,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const opcionesErrorVsIteraciones = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `Error según iteraciones - ${nombreSerie}`,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${Number(
              context.raw
            ).toExponential(4)}`;
          },
          afterLabel: function (context) {
            const item = datosPorIteraciones[context.dataIndex];
            return `x=${item.x} | n=${item.n} | iteraciones=${item.iteraciones}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Iteraciones",
        },
      },
      y: {
        title: {
          display: true,
          text: "Error",
        },
        ticks: {
          callback: function (value) {
            return Number(value).toExponential(2);
          },
        },
      },
    },
  };

  const opcionesResultadoVsIteraciones = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `Resultado y valor real según iteraciones - ${nombreSerie}`,
      },
      tooltip: {
        callbacks: {
          afterLabel: function (context) {
            const item = datosPorIteraciones[context.dataIndex];
            return `x=${item.x} | n=${item.n} | iteraciones=${item.iteraciones}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Iteraciones",
        },
      },
      y: {
        title: {
          display: true,
          text: "Valor",
        },
      },
    },
  };

  const opcionesErrorPorCalculo = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `Error por cálculo registrado - ${nombreSerie}`,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${Number(
              context.raw
            ).toExponential(4)}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Cálculos",
        },
      },
      y: {
        title: {
          display: true,
          text: "Error",
        },
        ticks: {
          callback: function (value) {
            return Number(value).toExponential(2);
          },
        },
      },
    },
  };

  const totalErrores = historialFiltrado.map((item) => Number(item.error));
  const errorPromedio =
    totalErrores.length > 0
      ? totalErrores.reduce((acc, val) => acc + val, 0) / totalErrores.length
      : 0;

  const mayorIteracion =
    historialFiltrado.length > 0
      ? Math.max(...historialFiltrado.map((item) => Number(item.iteraciones)))
      : 0;

  return (
    <div className="card">
      <div className="dashboard-header">
        <div>
          <h2>Dashboard</h2>
          <p className="dashboard-subtitle">
            Analiza la convergencia de las series según el número de iteraciones.
          </p>
        </div>

        <div className="dashboard-filter-box">
          <label className="dashboard-label">Filtrar por serie</label>
          <select
            className="dashboard-select"
            value={filtroSerie}
            onChange={(e) => setFiltroSerie(e.target.value)}
          >
            <option value="todas">Todas</option>
            <option value="seno">Seno</option>
            <option value="coseno">Coseno</option>
            <option value="tangente">Tangente</option>
          </select>
        </div>
      </div>

      {historialFiltrado.length === 0 ? (
        <p>No hay datos suficientes para mostrar los gráficos de {nombreSerie}.</p>
      ) : (
        <>
          <div className="dashboard-summary">
            <div className="summary-box">
              <span className="summary-label">Serie seleccionada</span>
              <span className="summary-value">{nombreSerie}</span>
            </div>

            <div className="summary-box">
              <span className="summary-label">Cantidad de cálculos</span>
              <span className="summary-value">{historialFiltrado.length}</span>
            </div>

            <div className="summary-box">
              <span className="summary-label">Error promedio</span>
              <span className="summary-value">
                {Number(errorPromedio).toExponential(4)}
              </span>
            </div>

            <div className="summary-box">
              <span className="summary-label">Mayor iteración usada</span>
              <span className="summary-value">{mayorIteracion}</span>
            </div>
          </div>

          <div className="chart-block">
            <h3 className="chart-title">Error vs Iteraciones</h3>
            <div className="chart-container">
              <Line
                data={datosErrorVsIteraciones}
                options={opcionesErrorVsIteraciones}
              />
            </div>
          </div>

          <div className="chart-block">
            <h3 className="chart-title">Resultado vs Valor real por iteraciones</h3>
            <div className="chart-container">
              <Line
                data={datosResultadoVsIteraciones}
                options={opcionesResultadoVsIteraciones}
              />
            </div>
          </div>

          <div className="chart-block">
            <h3 className="chart-title">Error por cálculo registrado</h3>
            <div className="chart-container">
              <Line
                data={datosErrorPorCalculo}
                options={opcionesErrorPorCalculo}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;