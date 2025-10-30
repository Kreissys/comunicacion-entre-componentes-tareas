// src/ListaTareas.js
import React from 'react';
import Tarea from './Tarea';

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  return (
    <ul>
      {tareas.map((tarea, index) => (
        <Tarea
          key={tarea.fecha} // Usamos la fecha como key única
          tarea={tarea.texto}
          completada={tarea.completada}
          onDelete={() => eliminarTarea(index)}
          onEdit={(nuevoTexto) => editarTarea(index, nuevoTexto)}
          onToggleCompletada={() => toggleCompletada(index)}
        />
      ))}
    </ul>
  );
}
// Nota: Tuve que cambiar el 'key' de index a 'tarea.fecha' porque 'index'
// cambia al filtrar/ordenar, lo que causa errores en React.

export default ListaTareas;