import { z } from "zod";

const textoObligatorio = (campo) =>
  z
    .string({ error: `${campo} es obligatorio` })
    .trim()
    .min(1, `${campo} es obligatorio`);

export const registroSchema = z
  .object({
    nombre: textoObligatorio("El nombre").min(3, "El nombre debe tener al menos 3 caracteres"),
    apellido: textoObligatorio("El apellido").min(3, "El apellido debe tener al menos 3 caracteres"),
    telefono: textoObligatorio("El teléfono").regex(
      /^09[0-9]{8}$/,
      "El teléfono debe tener 10 dígitos y empezar con 09"
    ),
    correo: textoObligatorio("El correo")
      .toLowerCase()
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "El correo no es válido"),
    password: z
      .string({ error: "La contraseña es obligatoria" })
      .min(1, "La contraseña es obligatoria")
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .max(64, "La contraseña no puede superar los 64 caracteres")
      .regex(/[A-Z]/, "La contraseña debe incluir una letra mayúscula")
      .regex(/[a-z]/, "La contraseña debe incluir una letra minúscula")
      .regex(/[0-9]/, "La contraseña debe incluir un número")
      .regex(/[^A-Za-z0-9]/, "La contraseña debe incluir un símbolo"),
    confirmarPassword: z
      .string({ error: "Confirma tu contraseña" })
      .min(1, "Confirma tu contraseña")
  })
  .refine((datos) => datos.password === datos.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"]
  });

export const loginSchema = z.object({
  correo: z.string().trim().toLowerCase().min(1),
  password: z.string().min(1)
});
