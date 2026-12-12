import { Request, Response, NextFunction } from 'express';
import { UsersService } from '../services/users.service.ts';
import { NotFoundError, ConflictError, BadRequestError } from '../services/errors.ts';

export class UsersController {
  static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await UsersService.getAll();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const user = await UsersService.getById(id);
      res.status(200).json(user);
    } catch (error) {
      if (error instanceof NotFoundError) {
        res.status(404).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, displayName } = req.body;
      const user = await UsersService.create(email, displayName);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof ConflictError) {
        res.status(409).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const { email, displayName } = req.body;
      const user = await UsersService.update(id, email, displayName);
      res.status(200).json(user);
    } catch (error) {
      if (error instanceof NotFoundError) {
        res.status(404).json({ error: error.message });
        return;
      }
      if (error instanceof ConflictError) {
        res.status(409).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      await UsersService.delete(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof NotFoundError) {
        res.status(404).json({ error: error.message });
        return;
      }
      next(error);
    }
  }
}
