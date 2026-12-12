import { Router } from 'express';
import { UsersController } from '../controllers/users.controller.js';
import { validateIdParam, validateUserBody } from '../middleware/validation.middleware.js';

export const usersRouter = Router();

usersRouter.get('/', UsersController.getAll);
usersRouter.get('/:id', validateIdParam('id'), UsersController.getById);
usersRouter.post('/', validateUserBody, UsersController.create);
usersRouter.patch('/:id', validateIdParam('id'), validateUserBody, UsersController.update);
usersRouter.delete('/:id', validateIdParam('id'), UsersController.delete);
