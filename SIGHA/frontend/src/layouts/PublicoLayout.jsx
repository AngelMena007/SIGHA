import PanelMarca from "../components/ui/PanelMarca";

// Estructura compartida por las páginas de registro e inicio de sesión
const PublicoLayout = ({ children }) => (
  <div className="flex min-h-screen flex-col sm:flex-row">

    <PanelMarca />

    <main className="flex min-h-screen w-full items-center justify-center bg-white py-8 sm:w-1/2">
      <div className="w-4/5">
        {children}
      </div>
    </main>

  </div>
);

export default PublicoLayout;
