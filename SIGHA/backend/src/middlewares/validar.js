// Valida req.body con un esquema de Zod antes de llegar al controlador
const validar = (esquema, mensajeGeneral) => (req, res, next) => {
  const validacion = esquema.safeParse(req.body ?? {});

  if (!validacion.success) {
    const errores = {};

    for (const detalle of validacion.error.issues) {
      const campo = detalle.path[0] ?? "general";
      errores[campo] ??= detalle.message;
    }

    return res.status(400).json({
      mensaje: mensajeGeneral ?? Object.values(errores)[0],
      errores
    });
  }

  req.body = validacion.data;
  next();
};

export default validar;
