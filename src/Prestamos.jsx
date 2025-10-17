import { useState } from 'react';

function Loans() {
  const [prestamos, setPrestamos] = useState([]);

  const solicitarPrestamo = () => {
    const monto = parseFloat(prompt("Monto del préstamo:"));
    const plazo = prompt("Plazo en meses:");

    if (!monto || !plazo) return alert("⚠️ Datos incompletos");

    const nuevo = { monto, plazo, estado: "pendiente", fecha: new Date().toLocaleDateString() };
    setPrestamos([...prestamos, nuevo]);
  };

  return (
    <div className="contenedor-prestamos">
      <h2>Solicitudes de Préstamo</h2>
      <button onClick={solicitarPrestamo}>Solicitar préstamo</button>

      <h3>Historial de Préstamos</h3>
      <ul>
        {prestamos.map((p, i) => (
          <li key={i}>
            Monto: ${p.monto} — Plazo: {p.plazo} meses — Estado: {p.estado} ({p.fecha})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Loans;
