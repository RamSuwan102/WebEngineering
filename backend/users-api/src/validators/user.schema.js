import {
  isString,
  isEmail,
  isStrongPassword,
} from './rules.js';
import { validate } from './validate.js';

const createUserErrors = (data) => {
  const errors = [];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  if (!isString(data.firstName) || data.firstName.trim().length < 2) {
    errors.push({ field: 'firstName', message: 'First name must be at least 2 characters' });
  }

  if (!isString(data.lastName) || data.lastName.trim().length < 2) {
    errors.push({ field: 'lastName', message: 'Last name must be at least 2 characters' });
  }

  if (!isEmail(data.email)) {
    errors.push({ field: 'email', message: 'Valid email is required' });
  }

  if (!isStrongPassword(data.password)) {
    errors.push({ field: 'password', message: 'Password must be at least 8 characters' });
  }

  if ('role' in data) {
    errors.push({ field: 'role', message: 'Role cannot be set during registration' });
  }

  return errors;
};

const updateUserErrors = (data) => {
  const errors = [];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  for (const field of ['firstName', 'lastName']) {
    if (field in data && (!isString(data[field]) || data[field].trim().length < 2)) {
      errors.push({ field, message: `${field} must be at least 2 characters` });
    }
  }

  if ('email' in data && !isEmail(data.email)) {
    errors.push({ field: 'email', message: 'Valid email is required' });
  }

  return errors;
};

export const createUserSchema = validate(createUserErrors);
export const updateUserSchema = validate(updateUserErrors);

export const validateCreateUser = (data) => {
  const errors = [];

  if (!isString(data.name) || data.name.trim().length < 2) {
    errors.push({
      field: 'name',
      message: 'Name must be at least 2 characters',
    });
  }

  if (!isEmail(data.email)) {
    errors.push({
      field: 'email',
      message: 'Valid email is required',
    });
  }

  if (!isStrongPassword(data.password)) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 8 characters',
    });
  }

  return errors;
};