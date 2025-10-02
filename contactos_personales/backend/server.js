const express = require("express"); 
const mongoose = require("mongoose");
const cors = require("cors"); 

const app = express(); 

app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/contactos", { 

})
.then(() => 
    console.log("✅ Conectado a MongoDB")
)
.catch(err =>
    console.error("❌ Error al conectar a MongoDB:", err)
);

const Contacto = mongoose.model("Contacto", { 
    nombre: String, 
    telefono: String, 
    correo: String, 
}); 


app.get("/", (req, res) => {
    res.send("El servidor de API de Contactos está funcionando en el puerto 4000.");
});


app.get("/api/contactos", async (req, res) => { 
    try {
        const contactos = await Contacto.find(); 
        res.json(contactos); 
    } catch (error) {
        console.error("Error al obtener contactos:", error);
        res.status(500).json({ mensaje: "Error interno del servidor al obtener contactos" });
    }
});

app.post("/api/contactos", async (req, res) => { 
    const { nombre, telefono, correo } = req.body; 
    const nuevoContacto = new Contacto({ nombre, telefono, correo }); 
    await nuevoContacto.save(); 
    res.status(201).json({ mensaje: "Contacto creado", nuevoContacto }); 
});

app.delete("/api/contactos/:id", async (req, res) => { 
    await Contacto.findByIdAndDelete(req.params.id); 
    res.json({ mensaje: "Contacto eliminado" }); 
}); 


const PORT = 4000; 
app.listen(PORT, () =>
{ 
    console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`); 
});