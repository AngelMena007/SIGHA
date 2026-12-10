// Ejecuta los casos de prueba contra la API, en una base de datos aparte.
// Uso: npm test (MongoDB debe estar encendido). No envía correos reales.
import { once } from "node:events";

const BASE_PRUEBAS = "sigha_pruebas";

Object.assign(process.env, {
  JWT_SECRET: "secreto-exclusivo-para-las-pruebas-locales",
  JWT_EXPIRES_IN: "1h",
  EMAIL_USER: "pruebas@ejemplo.com",
  EMAIL_APP_PASSWORD: "sin-uso",
  FRONTEND_URL: "http://localhost:5173",
  CORREOS_DIRECTOR: "director@ejemplo.com, otro@ejemplo.com"
});

const { default: mongoose } = await import("mongoose");
const { default: app } = await import("../src/app.js");
const { default: transporter } = await import("../src/config/mailer.js");
const { default: Usuario } = await import("../src/models/Usuario.js");

// Los correos se guardan en memoria en lugar de enviarse
const correos = [];
transporter.sendMail = async (mensaje) => correos.push(mensaje);

await mongoose.connect(process.env.MONGO_URI_PRUEBAS || "mongodb://127.0.0.1:27017", {
  dbName: BASE_PRUEBAS
});
await Usuario.deleteMany({});
await Usuario.init();

const servidor = app.listen(0);
await once(servidor, "listening");
const url = `http://127.0.0.1:${servidor.address().port}/api/auth`;

const pedir = async (metodo, ruta, datos, token) => {
  const respuesta = await fetch(url + ruta, {
    method: metodo,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: datos && JSON.stringify(datos)
  });
  return { estado: respuesta.status, ...(await respuesta.json()) };
};

let fallos = 0;
const comprobar = (numero, caso, correcto, r) => {
  if (!correcto) fallos++;
  console.log(
    `${correcto ? "OK   " : "FALLA"} ${String(numero).padEnd(3)} ${caso.padEnd(48)} HTTP ${r?.estado ?? "-"}  ${r?.mensaje ?? ""}`
  );
};

const datos = {
  nombre: "Andrea",
  apellido: "Salazar",
  telefono: "0991234567",
  correo: "director@ejemplo.com",
  password: "ClaveSegura123!",
  confirmarPassword: "ClaveSegura123!"
};
const credenciales = { correo: datos.correo, password: datos.password };
const tokenDelCorreo = () => correos.at(-1).text.match(/confirm\/([a-f0-9]{64})/)[1];

let r = await pedir("POST", "/register", { ...datos, nombre: "", telefono: "" });
comprobar(2, "Registro con campos obligatorios vacíos", r.estado === 400, r);

r = await pedir("POST", "/register", { ...datos, password: "12345678", confirmarPassword: "12345678" });
comprobar(4, "Registro con contraseña insegura", r.estado === 400, r);

r = await pedir("POST", "/register", { ...datos, confirmarPassword: "OtraClave123!" });
comprobar(5, "Contraseñas que no coinciden", r.estado === 400, r);

r = await pedir("POST", "/register", { ...datos, correo: "intruso@ejemplo.com" });
comprobar("+", "Registro con correo no autorizado", r.estado === 403, r);

comprobar("+", "Los registros rechazados no crean usuarios", (await Usuario.countDocuments()) === 0);

r = await pedir("POST", "/register", datos);
const guardado = await Usuario.findOne({ correo: datos.correo }).select("+password +tokenConfirmacion");
comprobar(1, "Registro con datos válidos", r.estado === 201 && guardado?.correoConfirmado === false, r);
comprobar("+", "Contraseña guardada como hash", guardado.password.startsWith("$2") && !("password" in r.usuario));

r = await pedir("POST", "/register", datos);
comprobar(3, "Registro con correo duplicado", r.estado === 409, r);

comprobar(6, "Correo de activación generado (envío simulado)", correos.length === 1 && correos[0].to === datos.correo);
comprobar("+", "El token se guarda como hash", guardado.tokenConfirmacion !== tokenDelCorreo());

r = await pedir("POST", "/login", credenciales);
comprobar(7, "Login sin activar la cuenta", r.estado === 403 && !r.token, r);

r = await pedir("POST", "/confirm/token-invalido");
comprobar(9, "Activación con token inválido", r.estado === 400, r);

const token = tokenDelCorreo();
r = await pedir("POST", `/confirm/${token}`);
comprobar(8, "Activación con token válido", r.estado === 200, r);

r = await pedir("POST", `/confirm/${token}`);
comprobar(10, "Reutilización del token", r.estado === 400, r);

await pedir("POST", "/register", { ...datos, correo: "otro@ejemplo.com" });
await Usuario.updateOne({ correo: "otro@ejemplo.com" }, { $set: { tokenConfirmacionExpira: new Date(Date.now() - 1000) } });
r = await pedir("POST", `/confirm/${tokenDelCorreo()}`);
comprobar(9, "Activación con token expirado", r.estado === 400, r);

r = await pedir("POST", "/register", { ...datos, correo: "otro@ejemplo.com" });
comprobar("+", "Nuevo registro después de vencer el enlace", r.estado === 201, r);

r = await pedir("POST", "/login", credenciales);
const jwt = r.token;
comprobar(11, "Login con credenciales correctas", r.estado === 200 && Boolean(jwt), r);

r = await pedir("POST", "/login", { ...credenciales, password: "Incorrecta123!" });
comprobar(12, "Login con contraseña incorrecta", r.estado === 401, r);

r = await pedir("POST", "/login", { ...credenciales, correo: "noexiste@ejemplo.com" });
comprobar(12, "Login con correo no registrado", r.estado === 401 && r.mensaje === "Credenciales incorrectas", r);

r = await pedir("GET", "/perfil");
comprobar(13, "Ruta protegida sin autenticación", r.estado === 401, r);

r = await pedir("GET", "/perfil", null, `${jwt}x`);
comprobar("+", "Ruta protegida con JWT alterado", r.estado === 401, r);

r = await pedir("GET", "/admin", null, jwt);
comprobar("+", "Ruta de director con JWT válido", r.estado === 200, r);

transporter.sendMail = async () => { throw new Error("fallo simulado"); };
await Usuario.deleteMany({});
r = await pedir("POST", "/register", datos);
comprobar("+", "Si falla el correo, se deshace el registro", r.estado === 503 && (await Usuario.countDocuments()) === 0, r);

transporter.sendMail = async (mensaje) => correos.push(mensaje);
for (let i = 0; i < 15; i++) r = await pedir("POST", "/login", { ...credenciales, password: "x" });
comprobar("+", "Bloqueo por demasiados intentos", r.estado === 429, r);

console.log("\nLa prueba 14 (cierre de sesión) se realiza desde el navegador.");
console.log(fallos === 0 ? "Todas las pruebas pasaron." : `${fallos} prueba(s) fallaron.`);

await Usuario.deleteMany({});
await mongoose.disconnect();
servidor.close();
process.exitCode = fallos === 0 ? 0 : 1;
