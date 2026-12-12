import { PostRepository, FindPostsOptions } from '../repositories/posts.repository.ts';
import { UserRepository } from '../repositories/users.repository.ts';
import { Post } from '../types/index.ts';
import { NotFoundError, BadRequestError } from './errors.ts';

export class PostsService {
  static async find(options: FindPostsOptions): Promise<Post[]> {
    return await PostRepository.find(options);
  }

  static async getById(id: number): Promise<Post> {
    const post = await PostRepository.getById(id);
    if (!post) {
      throw new NotFoundError('Пост не найден');
    }
    return post;
  }

  static async create(title: string, body: string, authorId: number): Promise<Post> {
    const user = await UserRepository.getById(authorId);
    if (!user) {
      throw new BadRequestError('Указанный автор не существует');
    }
    return await PostRepository.create(title, body, authorId);
  }

  static async update(id: number, title?: string, body?: string): Promise<Post> {
    const post = await PostRepository.getById(id);
    if (!post) {
      throw new NotFoundError('Пост не найден');
    }
    return await PostRepository.update(id, title, body);
  }

  static async delete(id: number): Promise<void> {
    const post = await PostRepository.getById(id);
    if (!post) {
      throw new NotFoundError('Пост не найден');
    }
    await PostRepository.delete(id);
  }
}
