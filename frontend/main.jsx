import React from 'react';
import ReactDOM from 'react-dom/client';

const App = () => {
  const [mensaje, setMensaje] = React.useState('');

  const obtenerSaludo = async () => {
    try {
      const res = await fetch('/api/saludo');
      const data = await res.json();
      setMensaje(data.mensaje);
    } catch (err) {
      setMensaje('Error: ' + err);
    }
  };

  const obtenerDespedida = async () => {
    try {
      const res = await fetch('/api/despedida');
      const data = await res.json();
      setMensaje(data.mensaje);
    } catch (err) {
      setMensaje('Error: ' + err);
    }
  };

  // NUEVA FUNCIÓN (Punto 5)
  // Llama a la nueva ruta que creaste en el backend
  const obtenerServidor = async () => {
    try {
      const res = await fetch('/api/servidor');
      const data = await res.json();
      setMensaje(data.mensaje); 
    } catch (err) {
      setMensaje('Error: ' + err);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h1>React Vite Docker + HTTPS</h1>

      <button onClick={obtenerSaludo}>
        Pedir saludo
      </button>

      <button
        onClick={obtenerDespedida}
        style={{ marginLeft: '10px' }}
      >
        Pedir despedida
      </button>

      {/* 4. NUEVO TERCER BOTÓN (Punto 5) */}
      <button
        onClick={obtenerServidor}
        style={{ marginLeft: '10px' }}
      >
        Api Servidor
      </button>

      <div style={{ marginTop: '20px' }}>
        <strong>Respuesta del servidor:</strong>
        <p>{mensaje}</p>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);