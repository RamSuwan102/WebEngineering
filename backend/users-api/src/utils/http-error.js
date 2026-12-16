
export class HttpError extends Error {
  constructor(status, message, details = null) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.details = details;
    this.detail = typeof details === 'string' ? details : message;
  }
}

export const unauthorized = (
  detail = 'Authentication required',
) => new HttpError(401, 'Unauthorized', detail);

export const forbidden = (
  detail = 'You are not allowed to perform this action',
) => new HttpError(403, 'Forbidden', detail);
export const badRequest = (detail = 'Bad Request', errors = null) => {
  const error = new HttpError(400, 'Bad Request', errors ?? detail);
  if (errors) error.detail = detail;
  return error;
};
export const conflict = (detail = 'Resource already exists') =>
  new HttpError(409, 'Conflict', detail);
export const notFound = (detail = 'Resource not found') =>
  new HttpError(404, 'Not Found', detail);