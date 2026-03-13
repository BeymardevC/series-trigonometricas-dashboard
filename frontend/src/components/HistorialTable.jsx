function HistorialTable({ historial }) {
  return (
    <div className="card">
      <h2>Historial de cálculos</h2>
      <p className="history-count">Registros en historial: {historial.length}</p>

      {historial.length === 0 ? (
        <p>No hay cálculos registrados todavía.</p>
      ) : (
        <div className="table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Serie</th>
                <th>x</th>
                <th>n</th>
                <th>Iteraciones</th>
                <th>Resultado</th>
                <th>Real</th>
                <th>Error</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {historial.map((item, index) => (
                <tr
                  key={item.id}
                  className={index % 2 === 0 ? "row-even" : "row-odd"}
                >
                  <td>{item.id}</td>
                  <td>{item.tipo}</td>
                  <td>{item.x}</td>
                  <td>{item.n}</td>
                  <td>{item.iteraciones}</td>
                  <td>{Number(item.resultado).toFixed(8)}</td>
                  <td>{Number(item.real).toFixed(8)}</td>
                  <td>{Number(item.error).toExponential(4)}</td>
                  <td>{new Date(item.fecha).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default HistorialTable;