export const validateBody = (validator) => {
  return (req, res, next) => {
    try {
      req.body = validator(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
};