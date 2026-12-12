import { CommentRepository } from '../repositories/comments.repository.ts';
import { PostRepository } from '../repositories/posts.repository.ts';
import { UserRepository } from '../repositories/users.repository.ts';
import { Comment } from '../types/index.ts';
import { NotFoundError, BadRequestError } from './errors.ts';

export class CommentsService {
  static async getByPostId(postId: number): Promise<Comment[]> {
    const post = await PostRepository.getById(postId);
    if (!post) {
      throw new NotFoundError('Пост не найден');
    }
    return await CommentRepository.getByPostId(postId);
  }

  static async create(postId: number, body: string, authorId: number): Promise<Comment> {
    const post = await PostRepository.getById(postId);
    if (!post) {
      throw new NotFoundError('Пост не найден');
    }

    const user = await UserRepository.getById(authorId);
    if (!user) {
      throw new BadRequestError('Указанный автор не существует');
    }

    return await CommentRepository.create(postId, body, authorId);
  }

  static async update(id: number, body: string): Promise<Comment> {
    const comment = await CommentRepository.getById(id);
    if (!comment) {
      throw new NotFoundError('Комментарий не найден');
    }
    return await CommentRepository.update(id, body);
  }

  static async delete(id: number): Promise<void> {
    const comment = await CommentRepository.getById(id);
    if (!comment) {
      throw new NotFoundError('Комментарий не найден');
    }
    await CommentRepository.delete(id);
  }
}
