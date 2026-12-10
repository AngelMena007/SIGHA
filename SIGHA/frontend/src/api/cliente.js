import axios from "axios";
import useAuthStore from "../store/authStore";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

// INTERCEPTOR DE SOLICITUDES
api.interceptors.request.use(
  (config) => {

    // Recuperar el token desde Zustand
    const token = useAuthStore.getState().token;

    // Identificar las rutas públicas
    const esRutaPublica =
      config.url === "/auth/login" ||
      config.url === "/auth/register" ||
      config.url?.startsWith("/auth/confirm/");

    // Agregar el JWT únicamente a nuestra API privada
    const destino = new URL(api.getUri(config), window.location.origin);
    const origenAPI = new URL(api.defaults.baseURL, window.location.origin);

    if (token && !esRutaPublica && destino.origin === origenAPI.origin) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// INTERCEPTOR DE RESPUESTAS
api.interceptors.response.use(
  (respuesta) => {
    return respuesta;
  },

  (error) => {

    const tokenActual = useAuthStore.getState().token;

    const autorizacion =
      error.config?.headers?.Authorization;

    if (
      error.response?.status === 401 &&
      tokenActual &&
      autorizacion === `Bearer ${tokenActual}`
    ) {
      useAuthStore.getState().cerrarSesion();
    }

    return Promise.reject(error);
  }
);

export default api;
