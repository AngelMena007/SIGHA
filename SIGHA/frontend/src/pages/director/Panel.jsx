import { useEffect, useState } from "react";
import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import { MODULOS } from "../../utils/modulos";
import { verificarDirector } from "../../api/auth.api";

const Panel = () => {
  const { usuario } = useAuth();
  const [acceso, setAcceso] = useState("Verificando permisos...");

  // El backend comprueba el JWT y el rol, no solo la interfaz
  useEffect(() => {
    const consultarAcceso = async () => {
      try {
        const respuesta = await verificarDirector();
        setAcceso(respuesta.mensaje);
      } catch (error) {
        setAcceso(
          error.response?.data?.mensaje ||
          "No se pudo verificar el acceso"
        );
      }
    };

    consultarAcceso();
  }, []);

  return (
    <>
      <h1 className="text-2xl font-black text-gray-600">Hola, {usuario?.nombre}</h1>
      <p role="status" className="mt-1 text-gray-600">{acceso}</p>
      <hr className="my-4 border-t-2 border-gray-300" />

      <h2 className="mb-4 text-xl font-semibold text-gray-700">Pasos para generar el horario</h2>

      <ol className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {MODULOS.map(({ ruta, nombre, descripcion }, indice) => (
          <li key={ruta} className="rounded-lg bg-white p-5 shadow">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-gray-800">{indice + 1}. {nombre}</h3>
              <span className="rounded bg-gray-200 px-2 py-1 text-xs font-semibold text-gray-700">Pendiente</span>
            </div>
            <p className="my-3 text-sm text-gray-600">{descripcion}</p>
            <Link to={`/dashboard/${ruta}`} className="text-sm font-semibold text-[#1F4E5F] underline">
              Ver módulo
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
};

export default Panel;
