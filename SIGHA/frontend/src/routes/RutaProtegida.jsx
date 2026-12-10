import { Navigate, Outlet, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

// Mejora la navegación; el control de acceso real está en el backend
const RutaProtegida = ({ roles }) => {
  const { autenticado, usuario } = useAuth();
  const location = useLocation();

  if (!autenticado || !roles.includes(usuario.rol)) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
};

export default RutaProtegida;
