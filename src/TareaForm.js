// src/TareaForm.js (Con Validación)
import React, { useState } from 'react';

function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState(""); // Estado para el error

  const handleSubmit = (e) => {
    e.preventDefault();

    if (texto.trim() === "") {
      setError("La tarea no puede estar vacía.");
      return;
    }
    if (texto.length > 100) {
      setError("La tarea es muy larga (máx. 100 caracteres).");
      return;
    }

    agregarTarea(texto);
    setTexto("");
    setError(""); 
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Añadir tarea..."
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            if (error) setError(""); 
          }}
        />
        <button type="submit">Agregar Tarea</button>
      </form>
      {error && <p className="error-msg">{error}</p>}
    </>
  );
}

export default TareaForm;