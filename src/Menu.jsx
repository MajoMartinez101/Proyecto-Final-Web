import { useLocation, Link } from 'react-router-dom';

function Menu() {
  const location = useLocation();
  const usuario = location.state?.usuario || 'usuario';

  return (
    <div className="contenedor-menu">
      <h1>Hola, bienvenido {usuario}</h1>
      <nav>
        <ul>
          <li><Link to="/transactions">💳 Transacciones</Link></li>
          <li><Link to="/loans">💰 Préstamos</Link></li>
          <li><Link to="/reports">📊 Reportes</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Menu;
