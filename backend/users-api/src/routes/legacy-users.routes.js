import { Router } from 'express';
import { LegacyUsersController } from '../controllers/legacy-users.controller.js';
import { validateBody } from '../middleware/validate-body.js';
import { validate } from '../validators/validate.js';
import { validateCreateUser } from '../validators/user.schema.js';

const router = Router();
const controller = new LegacyUsersController();

router.post('/', validateBody(validate(validateCreateUser)), controller.createUser);
router.get('/', controller.getUsers);
router.get('/:id', controller.getUserById);

export default router;
