import { useState } from 'react';

function Transactions() {
  const [transacciones, setTransacciones] = useState([]);

  const realizarTransaccion = (tipo) => {
    const monto = parseFloat(prompt(`Ingrese monto para ${tipo}:`));
    if (isNaN(monto) || monto <= 0) return alert("⚠️ Monto inválido");

    const nueva = { tipo, monto, fecha: new Date().toLocaleString() };
    setTransacciones([...transacciones, nueva]);
  };

  return (
    <div className="contenedor-transacciones">
      <h2>Gestión de Transacciones</h2>
      <button onClick={() => realizarTransaccion("depósito")}>Depositar</button>
      <button onClick={() => realizarTransaccion("retiro")}>Retirar</button>
      <button onClick={() => realizarTransaccion("transferencia")}>Transferir</button>

      <h3>Historial de Transacciones</h3>
      <ul>
        {transacciones.map((t, i) => (
          <li key={i}>{t.tipo} de ${t.monto} el {t.fecha}</li>
        ))}
      </ul>
    </div>
  );
}

export default Transactions;
