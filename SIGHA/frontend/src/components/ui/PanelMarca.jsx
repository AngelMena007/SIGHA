import { MdEventAvailable } from "react-icons/md";

const PanelMarca = () => (
  <div
    className="hidden sm:flex sm:w-1/2 min-h-screen flex-col items-center justify-center px-10 text-center"
    style={{ background: "linear-gradient(135deg, #1F4E5F 0%, #183D4A 60%, #112C36 100%)" }}
  >
    <MdEventAvailable size={110} className="text-slate-100" aria-hidden="true" />
    <p className="mt-6 text-4xl font-black text-slate-100">SIGHA</p>
    <p className="mt-4 max-w-sm text-lg text-[#9EC5D0]">
      Sistema Integral de Generación de Horarios Académicos de la ESFOT
    </p>
  </div>
);

export default PanelMarca;
