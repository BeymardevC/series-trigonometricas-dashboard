function CalculoForm({
  formCalculo,
  setFormCalculo,
  calcular,
  mensaje,
  error,
}) {
  return (
    <div className="card">
      <h2>Nuevo cálculo</h2>

      <input
        className="input"
        type="number"
        step="any"
        placeholder="Valor de x"
        value={formCalculo.x}
        onChange={(e) =>
          setFormCalculo({ ...formCalculo, x: e.target.value })
        }
      />

      <input
        className="input"
        type="number"
        placeholder="Número de términos (n)"
        value={formCalculo.n}
        onChange={(e) =>
          setFormCalculo({ ...formCalculo, n: e.target.value })
        }
      />

      <input
        className="input"
        type="number"
        placeholder="Número de iteraciones"
        value={formCalculo.iteraciones}
        onChange={(e) =>
          setFormCalculo({ ...formCalculo, iteraciones: e.target.value })
        }
      />

      <select
        className="input"
        value={formCalculo.tipo}
        onChange={(e) =>
          setFormCalculo({ ...formCalculo, tipo: e.target.value })
        }
      >
        <option value="seno">Seno</option>
        <option value="coseno">Coseno</option>
        <option value="tangente">Tangente</option>
      </select>

      <button className="button" onClick={calcular}>
        Calcular y guardar
      </button>

      {mensaje && <p className="success">{mensaje}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default CalculoForm;