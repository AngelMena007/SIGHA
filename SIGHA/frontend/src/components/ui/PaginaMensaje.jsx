const PaginaMensaje = ({ icono: Icono, titulo, mensaje, children }) => (
  <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-slate-600 text-slate-700">
      <Icono size={80} aria-hidden="true" />
    </div>

    <h1 className="mt-10 text-3xl text-gray-800 md:text-4xl">{titulo}</h1>
    <p role="status" className="mt-6 max-w-xl text-gray-600 md:text-lg">{mensaje}</p>

    {children}
  </main>
);

export default PaginaMensaje;
