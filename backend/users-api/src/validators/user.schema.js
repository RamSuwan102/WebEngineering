import {
  isString,
  isEmail,
  isStrongPassword,
} from './rules.js';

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