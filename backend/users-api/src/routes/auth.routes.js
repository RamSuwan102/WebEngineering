
import { Router } from 'express';
import { validateBody } from '../middleware/validate-body.js';
import { changePasswordSchema, loginSchema } from '../validators/auth.schema.js';
import { createUserSchema } from '../validators/user.schema.js';

export const createAuthRouter = (container) => {
  const router = Router();

  const { authController, authenticate } = container;

  router.post('/register', validateBody(createUserSchema), authController.register);
  router.post('/login', validateBody(loginSchema), authController.login);
  router.post('/refresh', authController.refresh);
  router.post('/logout', authController.logout);

  router.get('/me', authenticate, authController.me);
  router.patch('/password', authenticate, validateBody(changePasswordSchema), authController.changePassword);
  router.post('/change-password', authenticate, authController.changePassword);

  router.get('/github', authController.githubStart);
  router.get('/github/callback', authController.githubCallback);

  return router;
};
