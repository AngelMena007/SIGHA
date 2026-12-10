// Error con un código HTTP y un mensaje que sí puede mostrarse al usuario
class ErrorHttp extends Error {
  constructor(status, mensaje) {
    super(mensaje);
    this.status = status;
    this.esPublico = true;
  }
}

export default ErrorHttp;
