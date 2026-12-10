import { useState } from "react";
import { MdErrorOutline, MdMarkEmailRead, MdVerified } from "react-icons/md";
import { Link, useParams } from "react-router";
import PaginaMensaje from "../../components/ui/PaginaMensaje";
import { confirmarCuenta } from "../../api/auth.api";

const ICONOS = {
  pendiente: MdMarkEmailRead,
  cargando: MdMarkEmailRead,
  confirmado: MdVerified,
  error: MdErrorOutline
};

const Activar = () => {
  const { token } = useParams();

  const [estado, setEstado] = useState("pendiente");
  const [mensaje, setMensaje] = useState("");

  const manejarConfirmacion = async () => {
    setEstado("cargando");

    try {
      const respuesta = await confirmarCuenta(token);

      setMensaje(respuesta.mensaje);
      setEstado("confirmado");
    } catch (error) {
      setMensaje(
        error.response?.data?.mensaje ||
        "No se pudo confirmar la cuenta"
      );
      setEstado("error");
    }
  };

  return (
    <PaginaMensaje
      icono={ICONOS[estado]}
      titulo="Confirmación de cuenta"
      mensaje={mensaje || "Confirma tu correo para activar tu cuenta"}
    >
      {estado === "pendiente" && (
        <button
          type="button"
          onClick={manejarConfirmacion}
          className="m-5 rounded-xl bg-gray-600 p-3 text-white hover:bg-gray-900"
        >
          Confirmar mi cuenta
        </button>
      )}

      {estado === "cargando" && (
        <p className="mt-5">Confirmando cuenta...</p>
      )}

      {estado === "confirmado" && (
        <Link to="/login" className="m-5 rounded-xl bg-gray-600 px-8 py-3 text-white hover:bg-gray-900">
          Iniciar sesión
        </Link>
      )}

      {estado === "error" && (
        <p className="mt-3 text-red-600">Verifica el enlace recibido por correo.</p>
      )}
    </PaginaMensaje>
  );
};

export default Activar;
