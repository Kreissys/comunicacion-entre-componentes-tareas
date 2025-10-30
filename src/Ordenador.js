// src/Ordenador.js
import React from 'react';

function Ordenador({ setOrden }) {
  return (
    <div>
      <button onClick={() => setOrden('desc')}>Más Recientes</button>
      <button onClick={() => setOrden('asc')}>Más Antiguos</button>
    </div>
  );
}

export default Ordenador;