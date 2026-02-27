import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ProgramasAdmin.css";

function CrearPrograma({ modo = "crear" }) {
  const navigate = useNavigate();
  const { id } = useParams(); // solo para editar

  const API = import.meta.env.VITE_API_PROGRAMAS;
  const API_CENTROS = import.meta.env.VITE_API_CENTROS;

  const [centros, setCentros] = useState([]);
  const [programa, setPrograma] = useState({
    nombre: "",
    tipo: "", // predeterminado ninguna
    descripcion: "",
    centroId: 1,
  });

  // Obtener centros
  const obtenerCentros = async () => {
    const res = await fetch(API_CENTROS);
    const data = await res.json();
    setCentros(data);
  };

  // Obtener datos del programa si es editar
  const obtenerPrograma = async () => {
    if (modo === "editar" && id) {
      const res = await fetch(`${API}/${id}`);
      const data = await res.json();
      setPrograma({
        nombre: data.nombre,
        tipo: data.nivel || "",
        descripcion: data.descripcion,
        centroId: data.centroId,
      });
    }
  };

  useEffect(() => {
    obtenerCentros();
    obtenerPrograma();
  }, []);

  const guardarPrograma = async () => {
    if (!programa.nombre.trim()) return alert("El nombre es obligatorio");
    if (!programa.tipo.trim()) return alert("Selecciona un tipo de programa");

    if (modo === "crear") {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...programa, activo: true }),
      });
    } else if (modo === "editar") {
      await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(programa),
      });
    }

    navigate("/listarprogramas"); // regresar a la lista
  };

  return (
    <div className="contenido">
      <h1>{modo === "crear" ? "Crear Programa" : "Editar Programa"}</h1>

      <div className="form-programa">
        <input
          placeholder="Nombre"
          value={programa.nombre}
          onChange={(e) => setPrograma({ ...programa, nombre: e.target.value })}
        />

        <select
          value={programa.tipo}
          onChange={(e) => setPrograma({ ...programa, tipo: e.target.value })}
        >
          <option value="">Ninguna</option>
          <option value="Técnico">Técnico</option>
          <option value="Tecnólogo">Tecnólogo</option>
        </select>

        <textarea
          placeholder="Descripción"
          value={programa.descripcion}
          onChange={(e) => setPrograma({ ...programa, descripcion: e.target.value })}
        />

        <select
          value={programa.centroId}
          onChange={(e) =>
            setPrograma({ ...programa, centroId: Number(e.target.value) })
          }
        >
          {centros.map((c) => (
            <option key={c.idCENTRO} value={c.idCENTRO}>
              {c.nombre}
            </option>
          ))}
        </select>

        <button onClick={guardarPrograma}>
          {modo === "crear" ? "Crear" : "Guardar cambios"}
        </button>

        <button onClick={() => navigate("/listarprogramas")}>Cancelar</button>
      </div>
    </div>
  );
}

export default CrearPrograma;