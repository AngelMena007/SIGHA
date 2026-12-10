import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    apellido: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    telefono: {
      type: String,
      required: true,
      trim: true,
      match: /^09[0-9]{8}$/
    },
    correo: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },

    // En las siguientes etapas se agregarán: docente, estudiante y limpieza
    rol: {
      type: String,
      enum: ["director"],
      default: "director"
    },

    estado: {
      type: Boolean,
      default: true
    },

    // Confirmación de correo electrónico
    correoConfirmado: {
      type: Boolean,
      default: false
    },
    tokenConfirmacion: {
      type: String,
      select: false
    },
    tokenConfirmacionExpira: {
      type: Date,
      select: false
    }
  },
  {
    timestamps: true
  }
);

usuarioSchema.pre("save", async function () {

  if (!this.isModified("password")) {
    return;
  }
  this.password = await bcrypt.hash(this.password, 12);

});

usuarioSchema.methods.compararPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;
