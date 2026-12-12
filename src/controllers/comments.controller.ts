import { Request, Response, NextFunction } from 'express';
import { CommentsService } from '../services/comments.service.ts';
import { NotFoundError, BadRequestError } from '../services/errors.ts';

export class CommentsController {
  static async getByPostId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const postId = Number(req.params.postId);
      const comments = await CommentsService.getByPostId(postId);
      res.status(200).json(comments);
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
      const postId = Number(req.params.postId);
      const { body, authorId } = req.body;
      const comment = await CommentsService.create(postId, body, Number(authorId));
      res.status(201).json(comment);
    } catch (error) {
      if (error instanceof NotFoundError) {
        res.status(404).json({ error: error.message });
        return;
      }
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
      const { body } = req.body;
      const comment = await CommentsService.update(id, body);
      res.status(200).json(comment);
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
      await CommentsService.delete(id);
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
