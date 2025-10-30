// src/App.js (Versión Final con TAREA y LocalStorage)

// 1. ¡Importa useEffect!
import React, { useState, useEffect } from 'react';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';
import Ordenador from './Ordenador';
import './App.css';

function App() {

  // 2. MODIFICAMOS useState PARA CARGAR DATOS
  const [tareas, setTareas] = useState(() => {
    // Intentamos leer las tareas guardadas
    const tareasGuardadas = localStorage.getItem('mis-tareas-app');
    
    // Si encontramos algo...
    if (tareasGuardadas) {
      const tareasParseadas = JSON.parse(tareasGuardadas);
      // ¡IMPORTANTE! JSON no guarda "Dates", solo texto.
      // Debemos convertir el texto de fecha de nuevo a un objeto Date
      // para que el ordenamiento siga funcionando.
      return tareasParseadas.map(tarea => ({
        ...tarea,
        fecha: new Date(tarea.fecha)
      }));
    }
    
    // Si no hay nada guardado, empezamos con un array vacío
    return [];
  });

  const [filtro, setFiltro] = useState("Todas");
  const [orden, setOrden] = useState("desc");

  // 3. AÑADIMOS useEffect PARA GUARDAR DATOS
  // Este hook se ejecutará CADA VEZ que el estado 'tareas' cambie.
  useEffect(() => {
    // localStorage solo guarda texto, así que convertimos el array a JSON
    localStorage.setItem('mis-tareas-app', JSON.stringify(tareas));
  }, [tareas]); // El [tareas] le dice a React que vigile esa variable


  // ... (El resto de tus funciones: agregarTarea, eliminarTarea, etc. quedan EXACTAMENTE IGUAL) ...
  
  const agregarTarea = (texto) => {
    const nuevaTarea = {
      texto,
      completada: false,
      fecha: new Date()
    };
    setTareas([...tareas, nuevaTarea]);
  };

  const eliminarTarea = (index) => {
    // (Tu lógica de eliminarTarea...)
    // ... (copia y pega tu código original aquí)
    const tareasReales = [...tareas];
    const tareaAEliminar = tareasFiltradas[index];
    const indiceReal = tareasReales.findIndex(t => t.fecha === tareaAEliminar.fecha);

    if (indiceReal > -1) {
      tareasReales.splice(indiceReal, 1);
      setTareas(tareasReales);
    }
  };

  const editarTarea = (index, nuevoTexto) => {
    // (Tu lógica de editarTarea...)
    // ... (copia y pega tu código original aquí)
    const tareasReales = [...tareas];
    const tareaAEditar = tareasFiltradas[index];
    const indiceReal = tareasReales.findIndex(t => t.fecha === tareaAEditar.fecha);

    if (indiceReal > -1) {
      tareasReales[indiceReal].texto = nuevoTexto;
      setTareas(tareasReales);
    }
  };

  const toggleCompletada = (index) => {
    // (Tu lógica de toggleCompletada...)
    // ... (copia y pega tu código original aquí)
    const tareasReales = [...tareas];
    const tareaACompletar = tareasFiltradas[index];
    const indiceReal = tareasReales.findIndex(t => t.fecha === tareaACompletar.fecha);
    
    if (indiceReal > -1) {
      tareasReales[indiceReal].completada = !tareasReales[indiceReal].completada;
      setTareas(tareasReales);
    }
  };

  const filtrarTareas = (filtro) => {
    setFiltro(filtro);
  };
  
  let tareasFiltradas = [...tareas];

  if (filtro === "Pendientes") {
    tareasFiltradas = tareasFiltradas.filter(tarea => !tarea.completada);
  } else if (filtro === "Completadas") {
    tareasFiltradas = tareasFiltradas.filter(tarea => tarea.completada);
  }

  tareasFiltradas.sort((a, b) => {
    if (orden === 'asc') {
      return a.fecha - b.fecha;
    } else {
      return b.fecha - a.fecha;
    }
  });


  return (
    <div className="App">
      <h1>Lista de Tareas</h1>
      <TareaForm agregarTarea={agregarTarea} />
      
      <div className="controles">
        <Filtros filtrarTareas={filtrarTareas} />
        <Ordenador setOrden={setOrden} />
      </div>

      <ListaTareas
        tareas={tareasFiltradas}
        eliminarTarea={eliminarTarea}
        editarTarea={editarTarea}
        toggleCompletada={toggleCompletada}
      />
    </div>
  );
}

export default App;