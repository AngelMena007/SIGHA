import * as authService from "../services/auth.service.js";

// Datos que sí pueden salir en las respuestas: nunca la contraseña ni los tokens
const datosPublicos = (usuario) => ({
  id: usuario._id,
  nombre: usuario.nombre,
  apellido: usuario.apellido,
  telefono: usuario.telefono,
  correo: usuario.correo,
  rol: usuario.rol,
  estado: usuario.estado,
  correoConfirmado: usuario.correoConfirmado
});

// Express 5 envía automáticamente los errores de estas funciones a manejarErrores

export const registrarUsuario = async (req, res) => {
  const usuario = await authService.registrar(req.body);

  res.status(201).json({
    mensaje: "Cuenta registrada. Revisa tu correo para confirmarla.",
    usuario: datosPublicos(usuario)
  });
};

export const confirmarCuenta = async (req, res) => {
  await authService.confirmar(req.params.token);

  res.json({
    mensaje: "Correo confirmado correctamente"
  });
};

export const iniciarSesion = async (req, res) => {
  const { usuario, token } = await authService.iniciarSesion(req.body);

  res.json({
    mensaje: "Inicio de sesión correcto",
    token,
    usuario: datosPublicos(usuario)
  });
};

export const obtenerPerfil = (req, res) => {
  res.json({
    mensaje: "Perfil obtenido correctamente",
    usuario: datosPublicos(req.usuario)
  });
};

export const accederAdministracion = (req, res) => {
  res.json({
    mensaje: "Bienvenido al área de administración del director"
  });
};
