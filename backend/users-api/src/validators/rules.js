
export const string = (value) =>
  typeof value === 'string';

export const email = (value) =>
  typeof value === 'string' &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const password = (value) =>
  typeof value === 'string' && value.length >= 8;

export const lowercase = (value) =>
  typeof value === 'string' && value === value.toLowerCase();

export const oneOf = (value, allowedValues) =>
  allowedValues.includes(value);

// Backward compatibility with existing validators
export const isString = string;
export const isEmail = email;
export const isStrongPassword = password;
