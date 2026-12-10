import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import PanelLayout from "../layouts/PanelLayout";
import Activar from "../pages/auth/Activar";
import Login from "../pages/auth/Login";
import Registro from "../pages/auth/Registro";
import RevisarCorreo from "../pages/auth/RevisarCorreo";
import Modulo from "../pages/director/Modulo";
import Panel from "../pages/director/Panel";
import Perfil from "../pages/director/Perfil";
import NoEncontrada from "../pages/NoEncontrada";
import { MODULOS } from "../utils/modulos";
import RutaProtegida from "./RutaProtegida";

const AppRouter = () => (
  <BrowserRouter>
    <Routes>

      {/* Rutas públicas */}
      <Route index element={<Navigate to="/login" replace />} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Registro />} />
      <Route path="revisar-correo" element={<RevisarCorreo />} />
      <Route path="confirm/:token" element={<Activar />} />
      <Route path="*" element={<NoEncontrada />} />

      {/* Rutas protegidas del director */}
      <Route element={<RutaProtegida roles={["director"]} />}>
        <Route path="/dashboard" element={<PanelLayout />}>
          <Route index element={<Panel />} />
          <Route path="profile" element={<Perfil />} />
          {MODULOS.map(({ ruta, nombre, descripcion }) => (
            <Route
              key={ruta}
              path={ruta}
              element={<Modulo nombre={nombre} descripcion={descripcion} />}
            />
          ))}
        </Route>
      </Route>

    </Routes>
  </BrowserRouter>
);

export default AppRouter;
