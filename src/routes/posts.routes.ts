import { Router } from 'express';
import { PostsController } from '../controllers/posts.controller.ts';
import { CommentsController } from '../controllers/comments.controller.ts';
import { validateIdParam, validatePostBody, validateCommentBody } from '../middleware/validation.middleware.ts';

export const postsRouter = Router();

postsRouter.get('/', PostsController.find);
postsRouter.get('/:id', validateIdParam('id'), PostsController.getById);
postsRouter.post('/', validatePostBody, PostsController.create);
postsRouter.patch('/:id', validateIdParam('id'), validatePostBody, PostsController.update);
postsRouter.delete('/:id', validateIdParam('id'), PostsController.delete);

postsRouter.get('/:postId/comments', validateIdParam('postId'), CommentsController.getByPostId);
postsRouter.post('/:postId/comments', validateIdParam('postId'), validateCommentBody, CommentsController.create);
