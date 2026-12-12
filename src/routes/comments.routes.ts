import { Router } from 'express';
import { CommentsController } from '../controllers/comments.controller.ts';
import { validateIdParam, validateCommentBody } from '../middleware/validation.middleware.ts';

export const commentsRouter = Router();

commentsRouter.patch('/:id', validateIdParam('id'), validateCommentBody, CommentsController.update);
commentsRouter.delete('/:id', validateIdParam('id'), CommentsController.delete);
