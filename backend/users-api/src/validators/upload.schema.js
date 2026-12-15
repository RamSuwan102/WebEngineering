import { string } from './rules.js';
import { validate } from './validate.js';

const invalidBody = (data) =>
  !data || typeof data !== 'object' || Array.isArray(data);

export const presignSchema = validate((data) => {
  const errors = [];

  if (invalidBody(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  if (!string(data.contentType) || data.contentType.length > 50) {
    errors.push({ field: 'contentType', message: 'Content type must be a string of at most 50 characters' });
  }

  if (!Number.isInteger(data.size) || data.size < 1 || data.size > 50 * 1024 * 1024) {
    errors.push({ field: 'size', message: 'Size must be an integer between 1 and 52428800 bytes' });
  }

  return errors;
});

export const completeUploadSchema = validate((data) => {
  if (invalidBody(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  return string(data.key) && data.key.length > 0 && data.key.length <= 200
    ? []
    : [{ field: 'key', message: 'Key must be a string of at most 200 characters' }];
});