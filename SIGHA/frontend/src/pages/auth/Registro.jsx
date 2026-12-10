import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import Campo from "../../components/ui/Campo";
import PublicoLayout from "../../layouts/PublicoLayout";
import { registroSchema } from "../../utils/validaciones";
import { registrarUsuario } from "../../api/auth.api";

const Registro = () => {
  const navigate = useNavigate();
  const [errorServidor, setErrorServidor] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(registroSchema),
    defaultValues: {
      nombre: "",
      apellido: "",
      telefono: "",
      correo: "",
      password: "",
      confirmarPassword: ""
    }
  });

  const manejarRegistro = async (datos) => {
    setErrorServidor("");

    try {
      const respuesta = await registrarUsuario(datos);

      navigate("/revisar-correo", {
        replace: true,
        state: { correo: respuesta.usuario.correo }
      });

    } catch (error) {
      const errores = error.response?.data?.errores;

      if (errores) {
        Object.entries(errores).forEach(([campo, message]) => {
          setError(campo, { message });
        });
        return;
      }

      setErrorServidor(
        error.response?.data?.mensaje ||
        "No se pudo completar el registro"
      );
    }
  };

  return (
    <PublicoLayout>

      <h1 className="mb-2 text-center text-3xl font-semibold text-gray-600">Registro del director</h1>
      <p className="my-4 text-center text-sm text-gray-500">Por favor ingresa tus datos</p>

      <form onSubmit={handleSubmit(manejarRegistro)} noValidate>

        <Campo etiqueta="Nombres" placeholder="Ingresa tus nombres" autoComplete="given-name"
          registro={register("nombre")} error={errors.nombre} />

        <Campo etiqueta="Apellidos" placeholder="Ingresa tus apellidos" autoComplete="family-name"
          registro={register("apellido")} error={errors.apellido} />

        <Campo etiqueta="Teléfono" tipo="tel" placeholder="0991234567" autoComplete="tel"
          registro={register("telefono")} error={errors.telefono} />

        <Campo etiqueta="Correo electrónico" tipo="email" placeholder="Ingresa tu correo" autoComplete="email"
          registro={register("correo")} error={errors.correo} />

        <Campo etiqueta="Contraseña" tipo="password" placeholder="************" autoComplete="new-password"
          registro={register("password")} error={errors.password} />

        <p className="-mt-1 mb-3 text-xs text-gray-500">
          Mínimo 8 caracteres, con mayúscula, minúscula, número y símbolo.
        </p>

        <Campo etiqueta="Confirmar contraseña" tipo="password" placeholder="************" autoComplete="new-password"
          registro={register("confirmarPassword")} error={errors.confirmarPassword} />

        {errorServidor && (
          <p role="alert" className="my-3 text-sm text-red-600">{errorServidor}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 w-full rounded-xl bg-gray-600 py-2 text-white duration-300 hover:bg-gray-900 disabled:opacity-60"
        >
          {isSubmitting ? "Registrando..." : "Registrarse"}
        </button>

      </form>

      <div className="mt-5 flex items-center justify-between text-sm">
        <p>¿Ya posees una cuenta?</p>
        <Link to="/login" className="rounded-xl bg-gray-600 px-5 py-2 text-white hover:bg-gray-900">
          Iniciar sesión
        </Link>
      </div>

    </PublicoLayout>
  );
};

export default Registro;
