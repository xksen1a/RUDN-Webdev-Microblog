import pool from '../db/client.js';
import { Comment } from '../types/index.js';

export class CommentRepository {
  static async getByPostId(postId: number): Promise<Comment[]> {
    const { rows } = await pool.query(`
      SELECT c.id, c.post_id, c.body, c.created_at, c.author_id, u.display_name as author_name
      FROM comments c
      JOIN users u ON c.author_id = u.id
      WHERE c.post_id = $1
      ORDER BY c.created_at ASC, c.id ASC;
    `, [postId]);

    return rows.map(r => ({
      id: r.id,
      postId: r.post_id,
      body: r.body,
      author: { id: r.author_id, displayName: r.author_name },
      createdAt: new Date(r.created_at).toISOString()
    }));
  }

  static async getById(id: number): Promise<Comment | null> {
    const { rows } = await pool.query(`
      SELECT c.id, c.post_id, c.body, c.created_at, c.author_id, u.display_name as author_name
      FROM comments c
      JOIN users u ON c.author_id = u.id
      WHERE c.id = $1;
    `, [id]);

    if (rows.length === 0) return null;
    const r = rows[0];
    return {
      id: r.id,
      postId: r.post_id,
      body: r.body,
      author: { id: r.author_id, displayName: r.author_name },
      createdAt: new Date(r.created_at).toISOString()
    };
  }

  static async create(postId: number, body: string, authorId: number): Promise<Comment> {
    const { rows: commentRows } = await pool.query(
      'INSERT INTO comments (post_id, body, author_id) VALUES ($1, $2, $3) RETURNING id, post_id, body, created_at, author_id;',
      [postId, body, authorId]
    );
    const c = commentRows[0];
    const { rows: userRows } = await pool.query('SELECT display_name FROM users WHERE id = $1;', [authorId]);

    return {
      id: c.id,
      postId: c.post_id,
      body: c.body,
      author: { id: c.author_id, displayName: userRows[0].display_name },
      createdAt: new Date(c.created_at).toISOString()
    };
  }

  static async update(id: number, body: string): Promise<Comment> {
    await pool.query('UPDATE comments SET body = $1 WHERE id = $2;', [body, id]);
    return (await this.getById(id))!;
  }

  static async delete(id: number): Promise<boolean> {
    const { rowCount } = await pool.query('DELETE FROM comments WHERE id = $1;', [id]);
    return (rowCount ?? 0) > 0;
  }
}
