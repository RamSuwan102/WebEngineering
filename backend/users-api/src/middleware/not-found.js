import { HttpError } from '../utils/http-error.js';

export const notFound = (req, res, next) => {
  next(new HttpError(404, `Route not found: ${req.originalUrl}`));
};