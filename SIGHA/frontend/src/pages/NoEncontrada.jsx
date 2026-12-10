import { MdSearchOff } from "react-icons/md";
import { Link } from "react-router";
import PaginaMensaje from "../components/ui/PaginaMensaje";

const NoEncontrada = () => (
  <PaginaMensaje
    icono={MdSearchOff}
    titulo="Página no encontrada"
    mensaje="La dirección que ingresaste no existe."
  >
    <Link to="/login" className="m-5 rounded-xl bg-gray-600 px-8 py-3 text-white hover:bg-gray-900">
      Regresar
    </Link>
  </PaginaMensaje>
);

export default NoEncontrada;
