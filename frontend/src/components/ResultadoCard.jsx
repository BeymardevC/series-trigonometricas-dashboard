function ResultadoCard({ resultado }) {
  return (
    <div className="card">
      <h2>Último resultado</h2>

      <div className="result-grid">
        <div className="result-item">
          <span className="result-label">Serie</span>
          <span className="result-value">{resultado.tipo}</span>
        </div>

        <div className="result-item">
          <span className="result-label">x</span>
          <span className="result-value">{resultado.x}</span>
        </div>

        <div className="result-item">
          <span className="result-label">n</span>
          <span className="result-value">{resultado.n}</span>
        </div>

        <div className="result-item">
          <span className="result-label">Resultado aproximado</span>
          <span className="result-value">
            {Number(resultado.resultado).toFixed(8)}
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Valor real</span>
          <span className="result-value">
            {Number(resultado.real).toFixed(8)}
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Error</span>
          <span className="result-value">
            {Number(resultado.error).toExponential(4)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ResultadoCard;