const OBLIGATORIAS = [
  "MONGO_URI",
  "JWT_SECRET",
  "EMAIL_USER",
  "EMAIL_APP_PASSWORD",
  "FRONTEND_URL",
  "CORREOS_DIRECTOR"
];

// Evita iniciar el servidor con un archivo .env incompleto
const validarEntorno = () => {
  const faltantes = OBLIGATORIAS.filter((nombre) => !process.env[nombre]);

  if (faltantes.length > 0) {
    throw new Error(`Faltan variables en .env: ${faltantes.join(", ")}`);
  }

  if (
    process.env.JWT_SECRET.length < 32 ||
    process.env.JWT_SECRET.startsWith("REEMPLAZAR")
  ) {
    throw new Error("JWT_SECRET debe ser un secreto aleatorio de 32 caracteres o más");
  }
};

export default validarEntorno;
