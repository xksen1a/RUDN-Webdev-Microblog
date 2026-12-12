import { UserRepository } from '../repositories/users.repository.ts';
import { User } from '../types/index.ts';
import { NotFoundError, ConflictError } from './errors.ts';

export class UsersService {
  static async getAll(): Promise<User[]> {
    return await UserRepository.getAll();
  }

  static async getById(id: number): Promise<User> {
    const user = await UserRepository.getById(id);
    if (!user) {
      throw new NotFoundError('Пользователь не найден');
    }
    return user;
  }

  static async create(email: string, displayName: string): Promise<User> {
    const existing = await UserRepository.getByEmail(email);
    if (existing) {
      throw new ConflictError('Email уже занят');
    }
    return await UserRepository.create(email, displayName);
  }

  static async update(id: number, email?: string, displayName?: string): Promise<User> {
    const user = await UserRepository.getById(id);
    if (!user) {
      throw new NotFoundError('Пользователь не найден');
    }

    if (email !== undefined) {
      const existing = await UserRepository.getByEmail(email);
      if (existing && existing.id !== id) {
        throw new ConflictError('Email занят другим пользователем');
      }
    }

    return await UserRepository.update(id, email, displayName);
  }

  static async delete(id: number): Promise<void> {
    const user = await UserRepository.getById(id);
    if (!user) {
      throw new NotFoundError('Пользователь не найден');
    }
    await UserRepository.delete(id);
  }
}
