import rateLimit from "express-rate-limit";

// Bloquea tras 10 intentos de login fallidos en 15 minutos
const limitarIntentos = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    mensaje: "Demasiados intentos. Vuelve a intentarlo en 15 minutos."
  }
});

export default limitarIntentos;
