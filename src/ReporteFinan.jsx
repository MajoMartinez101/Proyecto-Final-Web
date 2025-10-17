import { useState } from 'react';

function Reports() {
  const [reporte] = useState({
    ingresos: 2500,
    egresos: 1200,
    deudas: 800,
  });

  return (
    <div className="contenedor-reportes">
      <h2>Reporte Financiero</h2>
      <p>💰 Ingresos totales: ${reporte.ingresos}</p>
      <p>💸 Egresos totales: ${reporte.egresos}</p>
      <p>📉 Deudas pendientes: ${reporte.deudas}</p>
    </div>
  );
}

export default Reports;
