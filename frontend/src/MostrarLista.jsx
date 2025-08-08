"use client"

import { useState } from "react"
import EditarModal from "./componentes/EditarModal"

function MostrarLista({ items, setItems }) {
  const [itemSeleccionado, setItemSeleccionado] = useState(null)
  const [mostrarModal, setMostrarModal] = useState(false)
  const [mensajeAlerta, setMensajeAlerta] = useState("")
  const [mostrarAlerta, setMostrarAlerta] = useState(false)

  const handleEditar = (item) => {
    setItemSeleccionado(item)
    setMostrarModal(true)
  }

  const handleEliminar = (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este contacto?")) {
      fetch(`http://localhost:5000/api/items/${id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (res.ok) {
            setItems(items.filter((item) => item._id !== id))
            setMensajeAlerta("✅ Contacto eliminado correctamente")
            setMostrarAlerta(true)
            setTimeout(() => setMostrarAlerta(false), 3000)
          } else {
            setMensajeAlerta("❌ No se pudo eliminar el contacto")
            setMostrarAlerta(true)
            setTimeout(() => setMostrarAlerta(false), 3000)
          }
        })
        .catch((error) => {
          console.error("Error al eliminar:", error)
          setMensajeAlerta("❌ Error en la conexión con el servidor")
          setMostrarAlerta(true)
          setTimeout(() => setMostrarAlerta(false), 3000)
        })
    }
  }

  const handleActualizar = (itemActualizado) => {
    const nuevosItems = items.map((item) => (item._id === itemActualizado._id ? itemActualizado : item))
    setItems(nuevosItems)
    setMostrarModal(false)
    setMensajeAlerta("✅ Contacto actualizado correctamente")
    setMostrarAlerta(true)
    setTimeout(() => setMostrarAlerta(false), 3000)
  }

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.encabezado}>
        <h2 style={estilos.titulo}>📄 Lista de Contactos</h2>
        <div style={estilos.contador}>{items.length} contactos</div>
      </div>

      {mostrarAlerta && (
        <div
          style={{
            ...estilos.alerta,
            backgroundColor: mensajeAlerta.includes("✅") ? "#dcfce7" : "#fee2e2",
            color: mensajeAlerta.includes("✅") ? "#166534" : "#b91c1c",
          }}
        >
          {mensajeAlerta}
        </div>
      )}

      {items.length === 0 ? (
        <div style={estilos.sinDatos}>
          <p>No hay contactos para mostrar</p>
          <p style={estilos.emoji}>📭</p>
        </div>
      ) : (
        <div style={estilos.tablaContenedor}>
          <table style={estilos.tabla}>
            <thead>
              <tr>
                <th style={estilos.th}>Nombre</th>
                <th style={estilos.th}>Apellido</th>
                <th style={estilos.th}>Teléfono</th>
                <th style={estilos.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} style={estilos.tr}>
                  <td style={estilos.td}>{item.nombre}</td>
                  <td style={estilos.td}>{item.apellido}</td>
                  <td style={estilos.td}>{item.telefono}</td>
                  <td style={estilos.td}>
                    <div style={estilos.botonesAccion}>
                      <button onClick={() => handleEditar(item)} style={estilos.btnEditar}>
                        <span style={estilos.iconoBtn}>✏️</span> Editar
                      </button>
                      <button onClick={() => handleEliminar(item._id)} style={estilos.btnEliminar}>
                        <span style={estilos.iconoBtn}>🗑️</span> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal de edición */}
      {mostrarModal && itemSeleccionado && (
        <EditarModal
          item={itemSeleccionado}
          isOpen={mostrarModal}
          onClose={() => setMostrarModal(false)}
          onUpdate={handleActualizar}
        />
      )}
    </div>
  )
}

const estilos = {
  contenedor: {
    padding: "0",
  },
  encabezado: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    backgroundColor: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
  },
  titulo: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#4a6cf7",
    margin: "0",
  },
  contador: {
    backgroundColor: "#e0e7ff",
    color: "#4338ca",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "500",
  },
  alerta: {
    margin: "15px 20px",
    padding: "12px 16px",
    borderRadius: "8px",
    fontWeight: "500",
    animation: "fadeIn 0.3s ease-in-out",
  },
  sinDatos: {
    textAlign: "center",
    padding: "40px 0",
    color: "#6b7280",
  },
  emoji: {
    fontSize: "48px",
    margin: "16px 0",
  },
  tablaContenedor: {
    padding: "0 20px 20px",
    overflowX: "auto",
  },
  tabla: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0",
    marginTop: "15px",
  },
  th: {
    backgroundColor: "#f1f5f9",
    color: "#475569",
    fontWeight: "600",
    padding: "14px 16px",
    textAlign: "left",
    fontSize: "14px",
    borderBottom: "2px solid #e2e8f0",
  },
  tr: {
    transition: "background-color 0.2s",
    "&:hover": {
      backgroundColor: "#f8fafc",
    },
  },
  td: {
    padding: "14px 16px",
    borderBottom: "1px solid #e2e8f0",
    color: "#334155",
  },
  botonesAccion: {
    display: "flex",
    gap: "8px",
  },
  btnEditar: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "8px 12px",
    backgroundColor: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#16a34a",
    },
  },
  btnEliminar: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "8px 12px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#dc2626",
    },
  },
  iconoBtn: {
    fontSize: "14px",
  },
}

export default MostrarLista
