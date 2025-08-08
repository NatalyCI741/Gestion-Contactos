"use client"

import { useState } from "react"

function FormularioItem({ items, setItems }) {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
  })

  const [mensaje, setMensaje] = useState("")
  const [mostrarMensaje, setMostrarMensaje] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.nombre || !formData.apellido || !formData.telefono) {
      setMensaje("⚠️ Todos los campos son obligatorios.")
      setMostrarMensaje(true)
      setTimeout(() => setMostrarMensaje(false), 3000)
      return
    }

    try {
      const respuesta = await fetch("http://localhost:5000/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (respuesta.ok) {
        const nuevoItem = await respuesta.json()
        setItems([...items, nuevoItem])
        setMensaje("✅ Datos guardados correctamente.")
        setMostrarMensaje(true)
        setTimeout(() => setMostrarMensaje(false), 3000)
        setFormData({ nombre: "", apellido: "", telefono: "" })
      } else {
        setMensaje("❌ Error al guardar los datos.")
        setMostrarMensaje(true)
        setTimeout(() => setMostrarMensaje(false), 3000)
      }
    } catch (error) {
      console.error("Error al enviar datos:", error)
      setMensaje("❌ Error en la conexión con el servidor.")
      setMostrarMensaje(true)
      setTimeout(() => setMostrarMensaje(false), 3000)
    }
  }

  return (
    <div style={estilos.contenedor}>
      <form onSubmit={handleSubmit} style={estilos.formulario}>
        <div style={estilos.campos}>
          <div style={estilos.campo}>
            <label style={estilos.label}>Nombre</label>
            <input
              type="text"
              name="nombre"
              placeholder="Ingrese nombre"
              value={formData.nombre}
              onChange={handleChange}
              style={estilos.input}
            />
          </div>
          
          <div style={estilos.campo}>
            <label style={estilos.label}>Apellido</label>
            <input
              type="text"
              name="apellido"
              placeholder="Ingrese apellido"
              value={formData.apellido}
              onChange={handleChange}
              style={estilos.input}
            />
          </div>
          
          <div style={estilos.campo}>
            <label style={estilos.label}>Teléfono</label>
            <input
              type="text"
              name="telefono"
              placeholder="Ingrese teléfono"
              value={formData.telefono}
              onChange={handleChange}
              style={estilos.input}
            />
          </div>
        </div>
        
        <button type="submit" style={estilos.boton}>
          <span style={estilos.iconoBoton}>💾</span> Guardar
        </button>
      </form>
      
      {mostrarMensaje && (
        <div
          style={{
            ...estilos.mensaje,
            backgroundColor: mensaje.includes("✅") ? "#dcfce7" : mensaje.includes("⚠️") ? "#fef9c3" : "#fee2e2",
            color: mensaje.includes("✅") ? "#166534" : mensaje.includes("⚠️") ? "#854d0e" : "#b91c1c",
          }}
        >
          {mensaje}
        </div>
      )}
    </div>
  )
}

const estilos = {
  contenedor: {
    padding: "20px",
  },
  formulario: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  campos: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "16px",
  },
  campo: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#4b5563",
  },
  input: {
    padding: "12px 16px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
    "&:focus": {
      borderColor: "#4a6cf7",
      boxShadow: "0 0 0 3px rgba(74, 108, 247, 0.2)",
      backgroundColor: "#fff",
    },
  },
  boton: {
    padding: "14px",
    fontSize: "16px",
    fontWeight: "600",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#4a6cf7",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    "&:hover": {
      backgroundColor: "#3b5de7",
      transform: "translateY(-1px)",
    },
    "&:active": {
      transform: "translateY(0)",
    },
  },
  iconoBoton: {
    fontSize: "18px",
  },
  mensaje: {
    marginTop: "16px",
    padding: "14px 16px",
    borderRadius: "8px",
    fontWeight: "500",
    animation: "fadeIn 0.3s ease-in-out",
  },
}

export default FormularioItem
