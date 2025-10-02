import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [contactos, setContactos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", telefono: "", correo: "" });

  useEffect(() => {
    //
  }, []);

  const obtenerContactos = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/contactos");
      setContactos(res.data);
    } catch (err) {
      console.error("Error al obtener contactos:", err.message);
    }
  };

  const crearContacto = async () => {
    if (!nuevo.nombre || !nuevo.telefono || !nuevo.correo) {
      alert("⚠️ Debes llenar todos los campos");
      return;
    }
    try {
      await axios.post("http://localhost:4000/api/contactos", nuevo);
      setNuevo({ ...nuevo, nombre: "", telefono: "", correo: "" });
      obtenerContactos();
    } catch (err) {
      console.error("Error al crear contacto:", err.message);
    }
  };

  const eliminarContacto = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/contactos/${id}`);
      obtenerContactos();
    } catch (err) {
      console.error("Error al eliminar contacto:", err.message);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>📒 Gestión de Contactos</h1>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
          style={{ marginRight: "5px" }}
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={nuevo.telefono}
          onChange={(e) => setNuevo({ ...nuevo, telefono: e.target.value })}
          style={{ marginRight: "5px" }}
        />
        <input
          type="email"
          placeholder="Correo"
          value={nuevo.correo}
          onChange={(e) => setNuevo({ ...nuevo, correo: e.target.value })}
          style={{ marginRight: "5px" }}
        />
        <button onClick={crearContacto}>➕ Agregar</button>
        
        <button onClick={obtenerContactos} style={{ marginLeft: '10px' }}>
          🔄 Recargar Contactos
        </button>
        
      </div>

      <h2>Lista de Contactos</h2>
      {contactos.length === 0 ? (
        <p>No hay contactos registrados.</p>
      ) : (
        <ul>
          {contactos.map((c) => (
            <li key={c._id} style={{ marginBottom: "10px" }}>
              <b>{c.nombre}</b> - {c.telefono} - {c.correo}
              <button
                onClick={() => eliminarContacto(c._id)}
                style={{ marginLeft: "10px", color: "red" }}
              >
                🗑️ Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;