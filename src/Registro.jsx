import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState({
    nombre: '',
    email: '',
    cuenta: '',
    tipo: 'ahorros',
    saldo: 0,
  });

  const manejarCambio = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  const registrarUsuario = (e) => {
    e.preventDefault();
    alert(`✅ Usuario ${usuario.nombre} registrado correctamente`);
    navigate('/');
  };

  return (
    <div className="contenedor-registro">
      <h2>Registro de Usuario</h2>
      <form onSubmit={registrarUsuario}>
        <input type="text" name="nombre" placeholder="Nombre" onChange={manejarCambio} />
        <input type="email" name="email" placeholder="Correo electrónico" onChange={manejarCambio} />
        <input type="text" name="cuenta" placeholder="Número de cuenta" onChange={manejarCambio} />
        <select name="tipo" onChange={manejarCambio}>
          <option value="ahorros">Cuenta de Ahorros</option>
          <option value="corriente">Cuenta Corriente</option>
        </select>
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default Register;
