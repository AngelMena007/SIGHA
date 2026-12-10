import { useEffect, useState } from "react";
import { MdAccountCircle } from "react-icons/md";
import { obtenerPerfil } from "../../api/auth.api";

const CAMPOS = [
  ["Nombres", "nombre"],
  ["Apellidos", "apellido"],
  ["Teléfono", "telefono"],
  ["Correo electrónico", "correo"],
  ["Rol", "rol"]
];

const Perfil = () => {
  const [perfil, setPerfil] = useState(null);
  const [error, setError] = useState("");

  const fecha = new Date().toLocaleDateString("es-EC", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  useEffect(() => {
    const consultarPerfil = async () => {
      try {
        const respuesta = await obtenerPerfil();
        setPerfil(respuesta.usuario);
      } catch (error) {
        setError(
          error.response?.data?.mensaje ||
          "No se pudo obtener el perfil"
        );
      }
    };

    consultarPerfil();
  }, []);

  return (
    <>
      <div
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6"
        style={{ background: "linear-gradient(135deg, #1F4E5F 0%, #183D4A 60%, #112C36 100%)" }}
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Información de la cuenta</h1>
          <p className="mt-0.5 text-[#9EC5D0]">Datos del director registrados en el sistema</p>
        </div>
        <p className="text-[#9EC5D0]">{fecha}</p>
      </div>

      <section className="my-6 max-w-2xl rounded-lg bg-white p-6 shadow">
        {error && <p role="alert" className="text-red-600">{error}</p>}
        {!error && !perfil && <p>Cargando perfil...</p>}

        {perfil && (
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <MdAccountCircle size={110} className="shrink-0 text-slate-500" aria-hidden="true" />
            <dl className="w-full">
              {CAMPOS.map(([etiqueta, campo]) => (
                <div key={campo} className="grid grid-cols-1 border-b border-gray-200 py-2 sm:grid-cols-3">
                  <dt className="font-semibold">{etiqueta}</dt>
                  <dd className="break-words text-gray-700 sm:col-span-2">{perfil[campo]}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>
    </>
  );
};

export default Perfil;
