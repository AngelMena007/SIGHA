import transporter from "../config/mailer.js";

const enviarCorreoActivacion = async (destinatario, enlace) => {
  await transporter.sendMail({
    from: `"SIGHA ESFOT" <${process.env.EMAIL_USER}>`,
    to: destinatario,
    subject: "Confirma tu cuenta de SIGHA",
    text: `Bienvenido a SIGHA, el sistema de horarios académicos de la ESFOT.

Para confirmar tu cuenta de director, abre el siguiente enlace:

${enlace}

El enlace vence en 30 minutos y solo puede usarse una vez.

Si no solicitaste esta cuenta, ignora este mensaje.`
  });
};

export default enviarCorreoActivacion;
