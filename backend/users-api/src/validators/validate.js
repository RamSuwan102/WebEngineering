import { HttpError } from '../utils/http-error.js';

export const validate = (schema) => {
  return (data) => {
    const errors = schema(data);

    if (errors.length > 0) {
      throw new HttpError(400, 'Validation failed', errors);
    }

    return data;
  };
};