import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Conectado a la base de datos del Cosmere 🌌"))
  .catch((err) => console.error("Error al conectar a MongoDB:", err));

const personajeSchema = new mongoose.Schema({
  id: Number,
  nombre: String,
  mundo: String,
  tipo: String,
  habilidad: String,
  libro: String,
  descripcion: String,
  valor: Number,
  imagenUrl: String
});

const Personaje = mongoose.model('Personaje', personajeSchema);


app.get('/api/personajes', async (req, res) => {
  try {
    const personajes = await Personaje.find();
    res.json(personajes);
  } catch (error) {
    res.status(500).json({ error: "Error al recuperar los archivos" });
  }
});

app.get('/api/personajes/:id', async (req, res) => {
  try {
    const personaje = await Personaje.findOne({ id: req.params.id });
    if (!personaje) return res.status(404).json({ error: "No encontrado" });
    res.json(personaje);
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

app.post('/api/personajes', async (req, res) => {
  try {
    const nuevoPersonaje = new Personaje(req.body);
    
    // Si no viene ID del frontend, le asignamos uno basado en el tiempo actual
    if (!nuevoPersonaje.id) {
      nuevoPersonaje.id = Date.now();
    }

    await nuevoPersonaje.save();
    res.status(201).json(nuevoPersonaje);
  } catch (error) {
    console.error("Error al guardar:", error);
    res.status(400).json({ error: "Error al guardar el personaje" });
  }
});

app.post('/api/seed', async (req, res) => {
  const datosIniciales = [
    { id: 1, nombre: "Kaladin", mundo: "Roshar", tipo: "Personaje", habilidad: "Vinculaluz", libro: "El Camino de los Reyes", descripcion: "Líder del Puente Cuatro.", valor: 5000, imagenUrl: "" },
    { id: 2, nombre: "Vin", mundo: "Scadrial", tipo: "Personaje", habilidad: "Nacida de la Bruma", libro: "El Imperio Final", descripcion: "Ladrona callejera que se convierte en la heroína de Luthadel.", valor: 8000, imagenUrl: "" }
  ];

  try {
    await Personaje.deleteMany();
    await Personaje.insertMany(datosIniciales);
    res.json({ mensaje: "Base de datos llenada con éxito" });
  } catch (error) {
    res.status(500).json({ error: "Error al sembrar datos" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor de los Archivos escuchando en el puerto ${PORT}`);
});