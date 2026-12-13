import { UsersController } from './controllers/users.controller.js';
import { UsersRepository } from './repositories/users.repository.js';
import { UsersV2Service } from './services/users-v2.service.js';

export function createContainer(overrides = {}) {
  const usersRepository =
    overrides.usersRepository ?? new UsersRepository();

  const usersService =
    overrides.usersService ??
    new UsersV2Service(usersRepository, overrides.hashPassword);

  const usersController = new UsersController(usersService);

  return { usersRepository, usersService, usersController };
}
