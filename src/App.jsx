// filepath: mi-proyecto-react/mi-proyecto-react/src/App.jsx

import React from 'react';
import Saludo from './components/Saludo';

function App() {
  return (
    <div>
      <h1>Bienvenido a mi proyecto de React</h1>
      <Saludo nombre="Usuario" />
      <button 
        onClick={() => alert('¡Hola! Has hecho clic en el botón.')} 
        className="mi-boton"
      >
        Haz clic aquí
      </button>
    </div>
  );
}

export default App;