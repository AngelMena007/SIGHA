import "dotenv/config";

import app from "./app.js";
import conectarBD from "./config/database.js";
import validarEntorno from "./config/env.js";

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
  try {
    validarEntorno();
    await conectarBD();

    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
      console.log(`Documentación en http://localhost:${PORT}/api/docs`);
    });

  } catch (error) {
    console.error("Error al iniciar servidor:", error.message);
    process.exit(1);
  }
};

iniciarServidor();
