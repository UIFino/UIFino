export class CliError extends Error {
  constructor(message, { hint } = {}) {
    super(message);
    this.hint = hint;
  }
}
