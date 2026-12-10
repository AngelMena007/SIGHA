import express from "express";
import {
  registrarUsuario,
  confirmarCuenta,
  iniciarSesion,
  obtenerPerfil,
  accederAdministracion
} from "../controllers/auth.controller.js";
import autenticar from "../middlewares/autenticar.js";
import autorizar from "../middlewares/autorizar.js";
import limitarIntentos from "../middlewares/limitarIntentos.js";
import validar from "../middlewares/validar.js";
import { registroSchema, loginSchema } from "../validators/auth.validator.js";

const router = express.Router();

// Rutas públicas
router.post("/register", validar(registroSchema), registrarUsuario);
router.post("/confirm/:token", confirmarCuenta);
router.post(
  "/login",
  limitarIntentos,
  validar(loginSchema, "Correo y contraseña son obligatorios"),
  iniciarSesion
);

// Ruta protegida con JWT
router.get("/perfil", autenticar, obtenerPerfil);

// Ruta protegida con JWT y rol de director
router.get("/admin", autenticar, autorizar("director"), accederAdministracion);

export default router;
