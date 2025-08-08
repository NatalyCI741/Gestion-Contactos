const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()
app.use(cors())
app.use(express.json())

// Conectar a MongoDB
mongoose
  .connect("mongodb://localhost:27017/nueva", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Conexión a MongoDB establecida"))
  .catch((err) => console.error("❌ Error de conexión a MongoDB:", err))

// Definir esquema y modelo
const itemSchema = new mongoose.Schema(
  {
    nombre: String,
    apellido: String,
    telefono: String,
  },
  { timestamps: true },
)

const Item = mongoose.model("Item", itemSchema)

// Rutas

// Obtener todos los items
app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (error) {
    console.error("Error al obtener items:", error)
    res.status(500).json({ message: "Error al obtener los items", error: error.message })
  }
})

// Crear un nuevo item
app.post("/api/items", async (req, res) => {
  try {
    const { nombre, apellido, telefono } = req.body

    if (!nombre || !apellido || !telefono) {
      return res.status(400).json({ message: "Todos los campos son requeridos" })
    }

    const newItem = new Item({ nombre, apellido, telefono })
    const savedItem = await newItem.save()
    res.status(201).json(savedItem)
  } catch (error) {
    console.error("Error al crear item:", error)
    res.status(500).json({ message: "Error al crear el item", error: error.message })
  }
})

// Actualizar un item por id
app.put("/api/items/:id", async (req, res) => {
  try {
    const { id } = req.params
    const { nombre, apellido, telefono } = req.body

    if (!nombre || !apellido || !telefono) {
      return res.status(400).json({ message: "Todos los campos son requeridos" })
    }

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      { nombre, apellido, telefono },
      { new: true, runValidators: true },
    )

    if (!updatedItem) {
      return res.status(404).json({ message: "Item no encontrado" })
    }

    res.json(updatedItem)
  } catch (error) {
    console.error("Error al actualizar item:", error)
    res.status(500).json({ message: "Error al actualizar el item", error: error.message })
  }
})

// Eliminar un item por id
app.delete("/api/items/:id", async (req, res) => {
  try {
    const { id } = req.params
    const deletedItem = await Item.findByIdAndDelete(id)

    if (!deletedItem) {
      return res.status(404).json({ message: "Item no encontrado" })
    }

    res.json({ message: "Item eliminado correctamente", item: deletedItem })
  } catch (error) {
    console.error("Error al eliminar item:", error)
    res.status(500).json({ message: "Error al eliminar el item", error: error.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`✅ Servidor corriendo en puerto ${PORT}`))
