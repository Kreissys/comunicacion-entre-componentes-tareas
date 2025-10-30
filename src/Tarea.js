// src/Tarea.js (Con CSS)
import React, { useState } from 'react';

function Tarea({ tarea, onDelete, onEdit, completada, onToggleCompletada }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tarea);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    onEdit(editedText);
    setIsEditing(false);
  };

  // Añadimos la clase 'completada' al <li> si la tarea lo está
  return (
    <li className={completada ? 'completada' : ''}>
      <input type="checkbox" checked={completada} onChange={onToggleCompletada} />
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
          />
          <button onClick={handleSaveClick} className="save">Guardar</button>
        </>
      ) : (
        <>
          <span>{tarea}</span>
          <button onClick={onDelete}>Eliminar</button>
          <button onClick={handleEditClick} className="edit">Editar</button>
        </>
      )}
    </li>
  );
}

export default Tarea;