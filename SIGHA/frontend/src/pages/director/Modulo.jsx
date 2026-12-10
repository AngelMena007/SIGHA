const Modulo = ({ nombre, descripcion }) => (
  <>
    <h1 className="text-2xl font-black text-gray-600">{nombre}</h1>
    <hr className="my-4 border-t-2 border-gray-300" />
    <p className="text-gray-700">{descripcion}</p>
    <p className="mt-4 rounded-lg bg-white p-5 text-gray-600 shadow">
      Este módulo se desarrollará en la siguiente etapa del proyecto.
    </p>
  </>
);

export default Modulo;
