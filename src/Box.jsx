import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Box() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');

  const validarUsuario = () => {
    if (nombre === 'juan' && password === '1234') {
      navigate('/menu', { state: { usuario: nombre } });
    } else {
      alert('❌ Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="contenedor-login">
      <h1>Plataforma Bancaria Estebanquito</h1>
      <input
        type="text"
        placeholder="Usuario"
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={validarUsuario}>Iniciar sesión</button>
      <button onClick={() => navigate('/register')}>Registrarse</button>
    </div>
  );
}

export default Box;
