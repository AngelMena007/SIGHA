import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useLocation } from "react-router";
import Campo from "../../components/ui/Campo";
import PublicoLayout from "../../layouts/PublicoLayout";
import useAuth from "../../hooks/useAuth";
import { loginSchema } from "../../utils/validaciones";

const Login = () => {
  // Hooks de navegación y autenticación
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [errorServidor, setErrorServidor] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { correo: "", password: "" }
  });

  // Función para iniciar sesión
  const manejarLogin = async ({ correo, password }) => {
    setErrorServidor("");

    try {
      await login(correo, password);

      const destino = location.state?.from || "/dashboard";
      navigate(destino, { replace: true });

    } catch (error) {
      setErrorServidor(
        error.response?.data?.mensaje ||
        "No se pudo iniciar sesión"
      );
    }
  };

  return (
    <PublicoLayout>

      <h1 className="text-center text-3xl font-semibold text-gray-600">Bienvenido(a)</h1>
      <p className="my-4 text-center text-gray-500">Por favor ingresa tus datos</p>

      <form onSubmit={handleSubmit(manejarLogin)} noValidate>

        <Campo etiqueta="Correo electrónico" tipo="email" placeholder="Ingresa tu correo" autoComplete="email"
          registro={register("correo")} error={errors.correo} />

        <Campo etiqueta="Contraseña" tipo="password" placeholder="************" autoComplete="current-password"
          registro={register("password")} error={errors.password} />

        {errorServidor && (
          <p role="alert" className="my-3 text-sm text-red-600">{errorServidor}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-3 block w-full rounded-xl bg-gray-600 py-2 text-center text-white duration-300 hover:bg-gray-900 disabled:opacity-60"
        >
          {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
        </button>

      </form>

      <div className="mt-6 flex items-center justify-between text-sm">
        <p>¿Aún no tienes cuenta?</p>
        <Link to="/register" className="rounded-xl bg-gray-600 px-5 py-2 text-white hover:bg-gray-900">
          Registrarse
        </Link>
      </div>

    </PublicoLayout>
  );
};

export default Login;
