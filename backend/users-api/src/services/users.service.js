import { UsersRepository } from '../repositories/users.repository.js';
import { hashPassword } from '../utils/password.js';
import { HttpError } from '../utils/http-error.js';
import { validate } from '../validators/validate.js';
import { validateCreateUser } from '../validators/user.schema.js';

export class UsersService {
  constructor(repository = new UsersRepository()) {
    this.repository = repository;
  }

  async createUser(data) {
    validate(validateCreateUser)(data);

    const email = data.email.toLowerCase().trim();

    const existingUser = await this.repository.findByEmail(email);

    if (existingUser) {
      throw new HttpError(409, 'Email already exists');
    }

    const user = await this.repository.create({
      name: data.name.trim(),
      email,
      passwordHash: await hashPassword(data.password),
    });

    return this.toPublicUser(user);
  }

  async getUsers() {
    const users = await this.repository.findAll();

    return users.map((user) => this.toPublicUser(user));
  }

  async getUserById(id) {
    const user = await this.repository.findById(id);

    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return this.toPublicUser(user);
  }

  toPublicUser(user) {
    const { passwordHash, ...publicUser } = user;
    return publicUser;
  }
}