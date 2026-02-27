import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EditarProgramasAdmin.css";

function EditarProgramasAdmin() {

  const { id } = useParams();
  const navigate = useNavigate();
  

const API = "http://localhost:4000/api/programas";
const API_CENTROS = "http://localhost:4000/api/centros";

  const [centros, setCentros] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [programa, setPrograma] = useState({
    nombre: "",
    tipo: "",
    descripcion: "",
    centroId: ""
  });

  useEffect(() => {
    if (id) {
      obtenerPrograma();
      obtenerCentros();
    }
  }, [id]);

  const obtenerPrograma = async () => {
    try {
      const res = await fetch(`${API}/${id}`);
      const data = await res.json();

      setPrograma({
        nombre: data.nombre || "",
        tipo: data.nivel || "",
        descripcion: data.descripcion || "",
        centroId: data.centroId || ""
      });

      setCargando(false);

    } catch (error) {
      console.error("Error al traer programa:", error);
    }
  };

  const obtenerCentros = async () => {
    try {
      const res = await fetch(API_CENTROS);
      const data = await res.json();
      setCentros(data);
    } catch (error) {
      console.error("Error al traer centros:", error);
    }
  };

  const guardarCambios = async () => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: programa.nombre,
          nivel: programa.tipo,
          descripcion: programa.descripcion,
          centroId: Number(programa.centroId)
        }),
      });

      if (!res.ok) throw new Error("Error al actualizar");

      navigate("/listarprogramas");

    } catch (error) {
      console.error(error);
      alert("No se pudo actualizar");
    }
  };

  if (cargando) {
    return <p>Cargando programa...</p>;
  }

  return (
    <div className="contenido">
      <h2>Editar Programa</h2>

      <div className="formulario">

        <input
          placeholder="Nombre"
          value={programa.nombre}
          onChange={e =>
            setPrograma({ ...programa, nombre: e.target.value })
          }
        />

        <select
          value={programa.tipo}
          onChange={e =>
            setPrograma({ ...programa, tipo: e.target.value })
          }
        >
          <option value="">Seleccione nivel</option>
          <option value="Técnico">Técnico</option>
          <option value="Tecnólogo">Tecnólogo</option>
        </select>

        <textarea
          placeholder="Descripción"
          value={programa.descripcion}
          onChange={e =>
            setPrograma({ ...programa, descripcion: e.target.value })
          }
        />

        <select
          value={programa.centroId}
          onChange={e =>
            setPrograma({ ...programa, centroId: e.target.value })
          }
        >
          <option value="">Seleccione centro</option>
          {centros.map(c => (
            <option key={c.idCENTRO} value={c.idCENTRO}>
              {c.nombre}
            </option>
          ))}
        </select>

        <div className="botones">
          <button onClick={guardarCambios}>
            Guardar Cambios
          </button>

          <button onClick={() => navigate("/listarprogramas")}>
            Cancelar
          </button>
        </div>

      </div>
    </div>
  );
}

export default EditarProgramasAdmin;