import { MdMarkEmailUnread } from "react-icons/md";
import { Link, Navigate, useLocation } from "react-router";
import PaginaMensaje from "../../components/ui/PaginaMensaje";

const RevisarCorreo = () => {
  const location = useLocation();
  const correo = location.state?.correo;

  // Solo tiene sentido después de registrarse
  if (!correo) {
    return <Navigate to="/register" replace />;
  }

  return (
    <PaginaMensaje
      icono={MdMarkEmailUnread}
      titulo="Revisa tu correo"
      mensaje={`Enviamos un enlace de activación a ${correo}. Vence en 30 minutos.`}
    >
      <p className="mt-3 text-sm text-gray-500">Si no lo encuentras, revisa la carpeta de spam.</p>
      <Link to="/login" className="mt-6 rounded-xl bg-gray-600 px-6 py-3 text-white hover:bg-gray-900">
        Ir a iniciar sesión
      </Link>
    </PaginaMensaje>
  );
};

export default RevisarCorreo;
