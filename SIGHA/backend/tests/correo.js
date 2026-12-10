// Comprueba la conexión con Gmail y envía un correo de prueba a tu propia cuenta.
// Uso: npm run probar-correo
import "dotenv/config";

const { default: transporter } = await import("../src/config/mailer.js");

try {
  await transporter.verify();
  console.log("Gmail aceptó las credenciales");

  await transporter.sendMail({
    from: `"SIGHA" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    subject: "Prueba de correo de SIGHA",
    text: "Si lees este mensaje, el envío de correos funciona."
  });
  console.log(`Correo de prueba enviado a ${process.env.EMAIL_USER}`);
} catch (error) {
  console.error("No se pudo enviar el correo:", error.message);
  process.exitCode = 1;
}
