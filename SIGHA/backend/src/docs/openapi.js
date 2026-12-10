const respuesta = (description, ejemplo) => ({
  description,
  content: {
    "application/json": {
      schema: { type: "object", properties: { mensaje: { type: "string" } } },
      example: ejemplo
    }
  }
});

const cuerpo = (propiedades, ejemplo) => ({
  required: true,
  content: {
    "application/json": {
      schema: {
        type: "object",
        required: Object.keys(propiedades),
        properties: propiedades
      },
      example: ejemplo
    }
  }
});

const texto = { type: "string" };
const correo = { type: "string", format: "email" };
const clave = { type: "string", format: "password", minLength: 8 };

const documentacion = {
  openapi: "3.0.3",
  info: {
    title: "API SIGHA",
    version: "1.0.0",
    description: "Registro, activación y autenticación del director de la ESFOT."
  },
  servers: [{ url: "/" }],
  tags: [{ name: "Autenticación" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
    }
  },
  paths: {
    "/api/auth/register": {
      post: {
        tags: ["Autenticación"],
        summary: "Registrar al director",
        description: "El correo debe constar en CORREOS_DIRECTOR. La cuenta queda pendiente de activación.",
        requestBody: cuerpo(
          {
            nombre: texto,
            apellido: texto,
            telefono: { type: "string", pattern: "^09[0-9]{8}$" },
            correo,
            password: clave,
            confirmarPassword: clave
          },
          {
            nombre: "Andrea",
            apellido: "Salazar",
            telefono: "0991234567",
            correo: "tu_correo@epn.edu.ec",
            password: "ClaveSegura123!",
            confirmarPassword: "ClaveSegura123!"
          }
        ),
        responses: {
          201: respuesta("Cuenta creada", { mensaje: "Cuenta registrada. Revisa tu correo para confirmarla." }),
          400: respuesta("Datos inválidos", { mensaje: "Las contraseñas no coinciden" }),
          403: respuesta("Correo no autorizado", { mensaje: "Este correo no está autorizado para registrarse como director" }),
          409: respuesta("Correo duplicado", { mensaje: "El correo ya está registrado" }),
          503: respuesta("No se pudo enviar el correo", { mensaje: "No se pudo enviar el correo de confirmación. Intenta registrarte de nuevo." })
        }
      }
    },
    "/api/auth/confirm/{token}": {
      post: {
        tags: ["Autenticación"],
        summary: "Activar la cuenta",
        parameters: [{ name: "token", in: "path", required: true, schema: texto }],
        responses: {
          200: respuesta("Cuenta activada", { mensaje: "Correo confirmado correctamente" }),
          400: respuesta("Token inválido, usado o expirado", { mensaje: "El enlace es inválido, ya fue usado o ha expirado" })
        }
      }
    },
    "/api/auth/login": {
      post: {
        tags: ["Autenticación"],
        summary: "Iniciar sesión",
        requestBody: cuerpo(
          { correo, password: clave },
          { correo: "tu_correo@epn.edu.ec", password: "ClaveSegura123!" }
        ),
        responses: {
          200: respuesta("Sesión iniciada: devuelve el JWT y los datos del usuario", { mensaje: "Inicio de sesión correcto", token: "eyJhbGciOi..." }),
          400: respuesta("Campos vacíos", { mensaje: "Correo y contraseña son obligatorios" }),
          401: respuesta("Credenciales incorrectas", { mensaje: "Credenciales incorrectas" }),
          403: respuesta("Cuenta sin activar o inactiva", { mensaje: "Debes confirmar tu correo antes de iniciar sesión" }),
          429: respuesta("Demasiados intentos", { mensaje: "Demasiados intentos. Vuelve a intentarlo en 15 minutos." })
        }
      }
    },
    "/api/auth/perfil": {
      get: {
        tags: ["Autenticación"],
        summary: "Consultar el perfil del usuario autenticado",
        security: [{ bearerAuth: [] }],
        responses: {
          200: respuesta("Perfil obtenido", { mensaje: "Perfil obtenido correctamente" }),
          401: respuesta("Token ausente, inválido o expirado", { mensaje: "Token no proporcionado" })
        }
      }
    },
    "/api/auth/admin": {
      get: {
        tags: ["Autenticación"],
        summary: "Verificar el acceso de director",
        security: [{ bearerAuth: [] }],
        responses: {
          200: respuesta("Acceso permitido", { mensaje: "Bienvenido al área de administración del director" }),
          401: respuesta("Token ausente, inválido o expirado", { mensaje: "Token no proporcionado" }),
          403: respuesta("El usuario no es director", { mensaje: "No tiene permisos para acceder" })
        }
      }
    }
  }
};

export default documentacion;
