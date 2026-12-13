import { Router } from 'express';
import { validateIdParam } from '../middleware/validate-id.js';

export function createUsersRouter(controller) {
  const router = Router();

  router.param('id', validateIdParam);

  router.get('/', controller.list);
  router.get('/:id', controller.getById);
  router.post('/', controller.create);
  router.patch('/:id', controller.update);
  router.delete('/:id', controller.remove);

  return router;
}
