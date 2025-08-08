// src/ListaConFormulario.jsx
import React, { useState, useEffect } from 'react';
import FormularioItem from './FormularioItem';
import MostrarLista from './MostrarLista';

function ListaConFormulario() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // Cargar los datos iniciales
    fetch('http://localhost:5000/api/items')
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((error) => console.error('Error al obtener los datos:', error));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Gestión de Contactos</h1>
      <FormularioItem items={items} setItems={setItems} />
      <MostrarLista items={items} setItems={setItems} />
    </div>
  );
}

export default ListaConFormulario;
