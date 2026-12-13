import { describe, it, expect, vi } from 'vitest';
import { UsersController } from '../../src/controllers/users.controller.js';

describe('UsersController', () => {
  it('lists users using the injected service', async () => {
    const usersService = {
      list: vi.fn().mockResolvedValue({
        data: [],
        meta: { page: 1, limit: 10, total: 0, totalPages: 1 },
      }),
    };
    const controller = new UsersController(usersService);
    const res = { json: vi.fn() };

    await controller.list({ query: {}, baseUrl: '/users' }, res);

    expect(usersService.list).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalled();
  });

  it('gets a user by ID', async () => {
    const user = { id: '123', firstName: 'Ram' };
    const usersService = { getById: vi.fn().mockResolvedValue(user) };
    const controller = new UsersController(usersService);
    const res = { json: vi.fn() };

    await controller.getById({ params: { id: '123' } }, res);

    expect(res.json).toHaveBeenCalledWith({ data: user });
  });

  it('creates a user and returns status 201', async () => {
    const user = { id: '123', firstName: 'Ram' };
    const usersService = { create: vi.fn().mockResolvedValue(user) };
    const controller = new UsersController(usersService);
    const res = {
      status: vi.fn().mockReturnThis(),
      location: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    await controller.create(
      { body: { firstName: 'Ram' }, baseUrl: '/users' },
      res,
    );

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalledWith('/users/123');
    expect(res.json).toHaveBeenCalledWith({ data: user });
  });

  it('removes a user and returns 204', async () => {
    const usersService = { remove: vi.fn().mockResolvedValue(undefined) };
    const controller = new UsersController(usersService);
    const res = {
      status: vi.fn().mockReturnThis(),
      end: vi.fn(),
    };

    await controller.remove({ params: { id: '123' } }, res);

    expect(usersService.remove).toHaveBeenCalledWith('123');
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.end).toHaveBeenCalled();
  });

  it('keeps the controller instance when a handler is detached', async () => {
    const usersService = {
      getById: vi.fn().mockResolvedValue({ id: '123' }),
    };
    const controller = new UsersController(usersService);
    const handler = controller.getById;
    const res = { json: vi.fn() };

    await handler({ params: { id: '123' } }, res);

    expect(usersService.getById).toHaveBeenCalledWith('123');
  });
});
