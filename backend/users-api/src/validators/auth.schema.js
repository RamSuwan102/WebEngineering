import { ROLES } from '../services/users.service.js';
import { email, oneOf, password, string } from './rules.js';
import { validate } from './validate.js';

const invalidBody = (data) =>
  !data || typeof data !== 'object' || Array.isArray(data);

const login = validate((data) => {
  const errors = [];

  if (invalidBody(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  if (!email(data.email)) {
    errors.push({ field: 'email', message: 'Valid email is required' });
  }

  if (!string(data.password) || data.password.length > 72) {
    errors.push({ field: 'password', message: 'Password must be a string of at most 72 characters' });
  }

  return errors;
});

export const loginSchema = (data) => {
  const validData = login(data);
  return { ...validData, email: validData.email.toLowerCase() };
};

export const changePasswordSchema = validate((data) => {
  const errors = [];

  if (invalidBody(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  if (!string(data.currentPassword) || data.currentPassword.length > 72) {
    errors.push({ field: 'currentPassword', message: 'Current password must be a string of at most 72 characters' });
  }

  if (!password(data.newPassword)) {
    errors.push({ field: 'newPassword', message: 'Password must be at least 8 characters' });
  }

  return errors;
});

export const changeRoleSchema = validate((data) => {
  if (invalidBody(data)) {
    return [{ field: 'body', message: 'Request body must be an object' }];
  }

  return oneOf(data.role, ROLES)
    ? []
    : [{ field: 'role', message: 'Role must be a supported value' }];
});
