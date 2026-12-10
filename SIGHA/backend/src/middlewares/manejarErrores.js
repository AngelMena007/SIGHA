const manejarErrores = (error, req, res, next) => {

  const estado = error.status || error.statusCode || 500;

  if (estado >= 500 && !error.esPublico) {
    console.error("Error del servidor:", error);
  }

  let mensaje = estado >= 500
    ? "Error interno del servidor"
    : "La solicitud no es válida";

  if (error.esPublico) {
    mensaje = error.message;
  }

  res.status(estado).json({ mensaje });
};

export default manejarErrores;
