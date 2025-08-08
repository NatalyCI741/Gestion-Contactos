"use client"

import { useState, useEffect } from "react"
import FormularioItem from "./FormularioItem"
import MostrarLista from "./MostrarLista"

function ListaConFormulario() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setCargando(true)
    fetch("http://localhost:5000/api/items")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al obtener los datos")
        }
        return res.json()
      })
      .then((data) => {
        setItems(data)
        setCargando(false)
      })
      .catch((error) => {
        console.error("Error al obtener los datos:", error)
        setError(error.message)
        setCargando(false)
      })
  }, [])

  return (
    <div style={estilos.app}>
      <header style={estilos.header}>
        <h1 style={estilos.titulo}>Gestión de Contactos</h1>
      </header>

      <main style={estilos.contenedor}>
        {error && (
          <div style={estilos.error}>
            <p>❌ {error}</p>
            <p>Verifica la conexión con el servidor</p>
          </div>
        )}

        {cargando ? (
          <div style={estilos.cargando}>
            <div style={estilos.spinner}></div>
            <p>Cargando datos...</p>
          </div>
        ) : (
          <div style={estilos.contenido}>
            <div style={estilos.seccion}>
              <h2 style={estilos.subtitulo}>Agregar Contacto</h2>
              <FormularioItem items={items} setItems={setItems} />
            </div>
            
            <div style={estilos.seccion}>
              <MostrarLista items={items} setItems={setItems} />
            </div>
          </div>
        )}
      </main>

      <footer style={estilos.footer}>
        <p>© {new Date().getFullYear()} Sistema de Gestión de Contactos</p>
      </footer>
    </div>
  )
}

const estilos = {
  app: {
    fontFamily: 
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif',
    color: "#333",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#4a6cf7",
    color: "white",
    padding: "20px 0",
    textAlign: "center",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  titulo: {
    fontSize: "32px",
    fontWeight: "700",
    margin: "0",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.2)",
  },
  contenedor: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px 20px",
    flex: "1",
  },
  error: {
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "20px",
    textAlign: "center",
    border: "1px solid #fecaca",
  },
  cargando: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 0",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid rgba(0, 0, 0, 0.1)",
    borderLeftColor: "#4a6cf7",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "16px",
  },
  contenido: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },
  seccion: {
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
  },
  subtitulo: {
    backgroundColor: "#f8fafc",
    color: "#4a6cf7",
    margin: "0",
    padding: "15px 20px",
    fontSize: "20px",
    fontWeight: "600",
    borderBottom: "1px solid #e2e8f0",
  },
  footer: {
    backgroundColor: "#1e293b",
    color: "#e2e8f0",
    textAlign: "center",
    padding: "15px 0",
    marginTop: "40px",
    fontSize: "14px",
  },
}

export default ListaConFormulario
