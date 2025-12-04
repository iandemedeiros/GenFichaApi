/**
 * Classe de erro customizada para a aplicação.
 * @extends Error
 */
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}