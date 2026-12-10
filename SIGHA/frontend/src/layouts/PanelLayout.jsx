import { MdAccountCircle, MdEventAvailable } from "react-icons/md";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { MODULOS } from "../utils/modulos";

const FONDO = { background: "linear-gradient(135deg, #1F4E5F 0%, #183D4A 0%, #112C36 0%)" };

const ENLACES = [
  { ruta: "/dashboard", nombre: "Dashboard" },
  { ruta: "/dashboard/profile", nombre: "Perfil" },
  ...MODULOS.map(({ ruta, nombre }) => ({ ruta: `/dashboard/${ruta}`, nombre }))
];

const PanelLayout = () => {
  const location = useLocation();
  const urlActual = location.pathname;

  // Obtener usuario y función logout
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  // Función para cerrar sesión
  const manejarSalida = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="md:flex md:min-h-screen">

      {/* Menú de navegación lateral */}
      <div className="px-5 py-4 md:w-1/5" style={FONDO}>

        <h2 className="text-center text-2xl font-black text-slate-200">SIGHA</h2>

        <div className="m-auto mt-8 flex h-28 w-28 items-center justify-center rounded-full border-2 border-slate-500 text-slate-200">
          <MdEventAvailable size={64} aria-hidden="true" />
        </div>

        {/* Nombre de usuario */}
        <p className="my-4 text-center text-sm text-slate-300">
          <span className="mr-1 inline-block h-3 w-3 rounded-full bg-green-600"></span>
          Bienvenido - {usuario?.nombre} {usuario?.apellido}
        </p>

        {/* Rol de usuario */}
        <p className="my-4 text-center text-sm text-slate-300">Rol - {usuario?.rol}</p>

        <hr className="mt-5 border-slate-500" />

        {/* Enlaces de navegación */}
        <nav aria-label="Menú principal">
          <ul className="mt-5">
            {ENLACES.map(({ ruta, nombre }) => (
              <li key={ruta} className="text-center">
                <Link
                  to={ruta}
                  aria-current={urlActual === ruta ? "page" : undefined}
                  className={`mt-2 block rounded-md px-3 py-2 text-lg hover:text-white ${
                    urlActual === ruta ? "bg-gray-900 text-white" : "text-slate-400"
                  }`}
                >
                  {nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>

      <div className="flex h-screen flex-1 flex-col justify-between bg-gray-100">

        {/* Menú de navegación superior */}
        <div className="flex items-center justify-center gap-5 py-2 md:justify-end" style={FONDO}>

          <div className="font-semibold text-slate-100">
            Usuario - {usuario?.nombre} {usuario?.apellido}
          </div>

          <MdAccountCircle size={40} className="text-slate-200" aria-hidden="true" />

          {/* Botón salir */}
          <button
            type="button"
            onClick={manejarSalida}
            className="mr-3 block rounded-lg bg-red-800 px-4 py-1 text-center text-white hover:bg-red-900"
          >
            Salir
          </button>

        </div>

        {/* Contenido de las páginas internas */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>

        <footer className="py-3 text-center text-sm text-slate-100" style={FONDO}>
          ESFOT · Escuela Politécnica Nacional
        </footer>

      </div>
    </div>
  );
};

export default PanelLayout;
