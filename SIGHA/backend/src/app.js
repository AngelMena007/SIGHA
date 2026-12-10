import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import rutas from "./routes/index.js";
import manejarErrores from "./middlewares/manejarErrores.js";
import documentacion from "./docs/openapi.js";

const app = express();

app.disable("x-powered-by");

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "API SIGHA funcionando correctamente"
  });
});

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(documentacion));
app.use("/api", rutas);

app.use((req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada"
  });
});

app.use(manejarErrores);

export default app;
