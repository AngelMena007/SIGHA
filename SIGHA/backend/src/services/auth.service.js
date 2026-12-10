import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";
import ErrorHttp from "../utils/ErrorHttp.js";
import enviarCorreoActivacion from "./correo.service.js";

const VIGENCIA_TOKEN = 30 * 60 * 1000;

const crearHash = (token) =>
  crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

// Solo los correos definidos en .env pueden registrarse como director
const esCorreoDeDirector = (correo) =>
  (process.env.CORREOS_DIRECTOR || "")
    .split(",")
    .map((valor) => valor.trim().toLowerCase())
    .filter(Boolean)
    .includes(correo);

const generarJWT = (usuario) => {
  return jwt.sign(
    {
      rol: usuario.rol
    },
    process.env.JWT_SECRET,
    {
      subject: usuario._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
      algorithm: "HS256"
    }
  );
};

export const registrar = async ({ nombre, apellido, telefono, correo, password }) => {
  if (!esCorreoDeDirector(correo)) {
    throw new ErrorHttp(403, "Este correo no está autorizado para registrarse como director");
  }

  // Verificar correo existente
  const existeUsuario = await Usuario.findOne({
    correo
  }).select("+tokenConfirmacionExpira");

  if (existeUsuario) {
    const registroVencido =
      !existeUsuario.correoConfirmado &&
      existeUsuario.tokenConfirmacionExpira < new Date();

    if (!registroVencido) {
      throw new ErrorHttp(409, "El correo ya está registrado");
    }

    // El enlace venció sin usarse: se permite registrarse de nuevo
    await Usuario.deleteOne({
      _id: existeUsuario._id,
      correoConfirmado: false
    });
  }

  // Generar el token de activación: en MongoDB solo se guarda su hash
  const token = crypto.randomBytes(32).toString("hex");
  let usuario;

  try {
    usuario = await Usuario.create({
      nombre,
      apellido,
      telefono,
      correo,
      password,
      rol: "director",
      correoConfirmado: false,
      tokenConfirmacion: crearHash(token),
      tokenConfirmacionExpira: new Date(Date.now() + VIGENCIA_TOKEN)
    });
  } catch (error) {
    if (error.code === 11000) {
      throw new ErrorHttp(409, "El correo ya está registrado");
    }

    if (error.name === "ValidationError") {
      throw new ErrorHttp(400, "Los datos enviados no son válidos");
    }

    throw error;
  }

  try {
    await enviarCorreoActivacion(
      usuario.correo,
      `${process.env.FRONTEND_URL}/confirm/${token}`
    );
  } catch (error) {
    console.error("Error al enviar correo:", error.message);

    // Sin correo no se podría activar la cuenta, así que se deshace el registro
    await Usuario.deleteOne({ _id: usuario._id });

    throw new ErrorHttp(
      503,
      "No se pudo enviar el correo de confirmación. Intenta registrarte de nuevo."
    );
  }

  return usuario;
};

export const confirmar = async (token) => {
  if (!/^[a-f0-9]{64}$/.test(token || "")) {
    throw new ErrorHttp(400, "Enlace de confirmación inválido");
  }

  // Operación atómica: el mismo enlace solo puede usarse una vez
  const usuario = await Usuario.findOneAndUpdate(
    {
      tokenConfirmacion: crearHash(token),
      tokenConfirmacionExpira: {
        $gt: new Date()
      },
      correoConfirmado: false
    },
    {
      $set: {
        correoConfirmado: true
      },
      $unset: {
        tokenConfirmacion: "",
        tokenConfirmacionExpira: ""
      }
    },
    {
      returnDocument: "after",
      runValidators: true
    }
  );

  if (!usuario) {
    throw new ErrorHttp(400, "El enlace es inválido, ya fue usado o ha expirado");
  }
};

export const iniciarSesion = async ({ correo, password }) => {
  const usuario = await Usuario.findOne({ correo }).select("+password");

  if (!usuario) {
    throw new ErrorHttp(401, "Credenciales incorrectas");
  }

  const passwordCorrecto =
    await usuario.compararPassword(password);

  if (!passwordCorrecto) {
    throw new ErrorHttp(401, "Credenciales incorrectas");
  }

  if (!usuario.estado) {
    throw new ErrorHttp(403, "Usuario inactivo");
  }

  if (!usuario.correoConfirmado) {
    throw new ErrorHttp(403, "Debes confirmar tu correo antes de iniciar sesión");
  }

  return {
    usuario,
    token: generarJWT(usuario)
  };
};
