import { useState } from "react";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";

// Campo de formulario conectado a React Hook Form mediante register()
const Campo = ({ etiqueta, tipo = "text", error, registro, ...atributos }) => {
  const [visible, setVisible] = useState(false);
  const esPassword = tipo === "password";
  const idError = `${registro.name}-error`;

  return (
    <div className="mb-3">
      <label htmlFor={registro.name} className="mb-1 block text-sm font-semibold">
        {etiqueta}
      </label>

      <div className="relative">
        <input
          id={registro.name}
          type={esPassword && visible ? "text" : tipo}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? idError : undefined}
          className={`block w-full rounded-md border px-2 py-1.5 text-gray-700 ${
            error ? "border-red-600" : "border-gray-300"
          } ${esPassword ? "pr-10" : ""}`}
          {...atributos}
          {...registro}
        />

        {esPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {visible ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
          </button>
        )}
      </div>

      {error && (
        <p id={idError} className="mt-1 text-sm text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default Campo;
