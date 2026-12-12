import { Request, Response, NextFunction } from 'express';
import { PostsService } from '../services/posts.service.ts';
import { NotFoundError, BadRequestError } from '../services/errors.ts';

export class PostsController {
  static async find(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { authorId, q, sort, limit, page } = req.query;

      let parsedAuthorId: number | undefined;
      if (authorId !== undefined) {
        const str = String(authorId);
        parsedAuthorId = Number(str);
        if (!/^\d+$/.test(str) || !Number.isInteger(parsedAuthorId) || parsedAuthorId <= 0) {
          res.status(400).json({ error: 'Параметр authorId должен быть целым положительным числом' });
          return;
        }
      }

      let parsedSort: 'new' | 'old' | 'title' = 'new';
      if (sort !== undefined) {
        const str = String(sort);
        if (str !== 'new' && str !== 'old' && str !== 'title') {
          res.status(400).json({ error: 'Недопустимое значение параметра sort' });
          return;
        }
        parsedSort = str;
      }

      let parsedLimit = 10;
      if (limit !== undefined) {
        const str = String(limit);
        parsedLimit = Number(str);
        if (!/^\d+$/.test(str) || !Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
          res.status(400).json({ error: 'Параметр limit должен быть числом от 1 до 50' });
          return;
        }
      }

      let parsedPage = 1;
      if (page !== undefined) {
        const str = String(page);
        parsedPage = Number(str);
        if (!/^\d+$/.test(str) || !Number.isInteger(parsedPage) || parsedPage < 1) {
          res.status(400).json({ error: 'Параметр page должен быть целым положительным числом' });
          return;
        }
      }

      const posts = await PostsService.find({
        authorId: parsedAuthorId,
        q: q !== undefined ? String(q) : undefined,
        sort: parsedSort,
        limit: parsedLimit,
        page: parsedPage
      });

      res.status(200).json(posts);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const post = await PostsService.getById(id);
      res.status(200).json(post);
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
      const { title, body, authorId } = req.body;
      const post = await PostsService.create(title, body, Number(authorId));
      res.status(201).json(post);
    } catch (error) {
      if (error instanceof BadRequestError) {
        res.status(400).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      const { title, body } = req.body;
      const post = await PostsService.update(id, title, body);
      res.status(200).json(post);
    } catch (error) {
      if (error instanceof NotFoundError) {
        res.status(404).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      await PostsService.delete(id);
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
