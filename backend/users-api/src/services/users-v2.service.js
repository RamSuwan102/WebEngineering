import { HttpError } from '../utils/http-error.js';
import { hashPassword } from '../utils/password.js';
import { parsePagination } from '../utils/query.js';

export class UsersV2Service {
  constructor(repository, hasher = hashPassword) {
    this.repository = repository;
    this.hashPassword = hasher;
  }

  async list(query = {}) {
    const { page, limit, offset } = parsePagination(query);
    const users = await this.repository.findAll();
    const data = users.slice(offset, offset + limit).map(this.toPublicUser);
    const total = users.length;

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  async getById(id) {
    const user = await this.repository.findById(id);
    if (!user) throw new HttpError(404, 'User not found');
    return this.toPublicUser(user);
  }

  async create(data) {
    const { firstName, lastName, email, password, address } = data ?? {};

    if (
      typeof firstName !== 'string' || firstName.trim().length < 1 ||
      typeof lastName !== 'string' || lastName.trim().length < 1 ||
      typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof password !== 'string' || password.length < 8
    ) {
      throw new HttpError(400, 'Validation failed');
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (await this.repository.findByEmail(normalizedEmail)) {
      throw new HttpError(409, 'Email already exists');
    }

    const user = await this.repository.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: normalizedEmail,
      passwordHash: await this.hashPassword(password),
      ...(address !== undefined ? { address } : {}),
    });

    return this.toPublicUser(user);
  }

  async update(id, changes) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new HttpError(404, 'User not found');

    const safeChanges = {};
    for (const key of ['firstName', 'lastName', 'address', 'phone']) {
      if (changes?.[key] !== undefined) safeChanges[key] = changes[key];
    }

    if (changes?.firstName !== undefined || changes?.lastName !== undefined) {
      safeChanges.name =
        `${safeChanges.firstName ?? existing.firstName} ${safeChanges.lastName ?? existing.lastName}`;
    }

    const updated = await this.repository.update(id, safeChanges);
    return this.toPublicUser(updated);
  }

  async remove(id) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new HttpError(404, 'User not found');
    await this.repository.delete(id);
  }

  toPublicUser(user) {
    const { passwordHash, ...publicUser } = user;
    return publicUser;
  }
}
