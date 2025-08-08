"use client"

import { useState } from "react"

function EditarModal({ item, isOpen, onClose, onUpdate }) {
  const [formData, setFormData] = useState({
    nombre: item.nombre,
    apellido: item.apellido,
    telefono: item.telefono,
  })

  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.nombre || !formData.apellido || !formData.telefono) {
      setError("Todos los campos son obligatorios")
      return
    }

    try {
      const respuesta = await fetch(`http://localhost:5000/api/items/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (respuesta.ok) {
        const itemActualizado = await respuesta.json()
        onUpdate(itemActualizado)
      } else {
        setError("Error al actualizar los datos")
      }
    } catch (error) {
      console.error("Error al enviar datos:", error)
      setError("Error en la conexión con el servidor")
    }
  }

  if (!isOpen) return null

  return (
    <div style={estilos.overlay}>
      <div style={estilos.modal}>
        <div style={estilos.modalHeader}>
          <h3 style={estilos.modalTitulo}>✏️ Editar Contacto</h3>
          <button onClick={onClose} style={estilos.cerrarBtn}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} style={estilos.formulario}>
          <div style={estilos.grupo}>
            <label style={estilos.label}>Nombre</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} style={estilos.input} />
          </div>

          <div style={estilos.grupo}>
            <label style={estilos.label}>Apellido</label>
            <input
              type="text"
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              style={estilos.input}
            />
          </div>

          <div style={estilos.grupo}>
            <label style={estilos.label}>Teléfono</label>
            <input
              type="text"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              style={estilos.input}
            />
          </div>

          {error && <p style={estilos.error}>{error}</p>}

          <div style={estilos.botonesContainer}>
            <button type="button" onClick={onClose} style={estilos.cancelarBtn}>
              Cancelar
            </button>
            <button type="submit" style={estilos.guardarBtn}>
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const estilos = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    backdropFilter: "blur(4px)",
  },
  modal: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    width: "100%",
    maxWidth: "500px",
    overflow: "hidden",
    animation: "fadeIn 0.3s ease-out",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    backgroundColor: "#4a6cf7",
    color: "white",
  },
  modalTitulo: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600",
  },
  cerrarBtn: {
    background: "none",
    border: "none",
    fontSize: "24px",
    fontWeight: "bold",
    cursor: "pointer",
    color: "white",
    padding: "0 8px",
  },
  formulario: {
    padding: "24px",
  },
  grupo: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#4b5563",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
  },
  error: {
    color: "#dc2626",
    fontSize: "14px",
    marginBottom: "16px",
    padding: "10px",
    backgroundColor: "#fee2e2",
    borderRadius: "6px",
  },
  botonesContainer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "24px",
  },
  cancelarBtn: {
    padding: "10px 16px",
    backgroundColor: "#f1f5f9",
    color: "#475569",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  guardarBtn: {
    padding: "10px 16px",
    backgroundColor: "#4a6cf7",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
}

export default EditarModal
