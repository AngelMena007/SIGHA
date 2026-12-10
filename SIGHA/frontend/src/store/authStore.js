import { create } from "zustand";

// La sesión vive en memoria: al recargar la página hay que iniciar sesión
const useAuthStore = create((set) => ({
  usuario: null,
  token: null,

  establecerSesion: (usuario, token) => {
    set({ usuario, token });
  },

  cerrarSesion: () => {
    set({
      usuario: null,
      token: null
    });
  }
}));

export default useAuthStore;
