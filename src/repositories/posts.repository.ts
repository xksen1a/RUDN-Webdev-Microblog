import pool from '../db/client.ts';
import { Post } from '../types/index.ts';

export interface FindPostsOptions {
  authorId?: number;
  q?: string;
  sort: 'new' | 'old' | 'title';
  limit: number;
  page: number;
}

export class PostRepository {
  static async find(options: FindPostsOptions): Promise<Post[]> {
    const { authorId, q, sort, limit, page } = options;
    
    let queryText = `
      SELECT p.id, p.title, p.body, p.created_at, p.author_id, u.display_name as author_name,
             COUNT(c.id)::int as comments_count
      FROM posts p
      JOIN users u ON p.author_id = u.id
      LEFT JOIN comments c ON p.id = c.post_id
    `;
    
    const values: any[] = [];
    const whereClauses: string[] = [];

    if (authorId) {
      values.push(authorId);
      whereClauses.push(`p.author_id = $${values.length}`);
    }

    if (q && q.trim().length > 0) {
      values.push(`%${q.trim()}%`);
      whereClauses.push(`p.title ILIKE $${values.length}`);
    }

    if (whereClauses.length > 0) {
      queryText += ' WHERE ' + whereClauses.join(' AND ');
    }

    queryText += ' GROUP BY p.id, u.id ';

    if (sort === 'old') {
      queryText += ' ORDER BY p.created_at ASC, p.id ASC ';
    } else if (sort === 'title') {
      queryText += ' ORDER BY p.title ASC, p.id ASC ';
    } else {
      queryText += ' ORDER BY p.created_at DESC, p.id DESC ';
    }

    const offset = (page - 1) * limit;
    values.push(limit);
    queryText += ` LIMIT $${values.length}`;
    values.push(offset);
    queryText += ` OFFSET $${values.length}`;

    const { rows } = await pool.query(queryText, values);

    return rows.map(r => ({
      id: r.id,
      title: r.title,
      body: r.body,
      author: { id: r.author_id, displayName: r.author_name },
      commentsCount: r.comments_count,
      createdAt: new Date(r.created_at).toISOString()
    }));
  }

  static async getById(id: number): Promise<Post | null> {
    const { rows } = await pool.query(`
      SELECT p.id, p.title, p.body, p.created_at, p.author_id, u.display_name as author_name,
             COUNT(c.id)::int as comments_count
      FROM posts p
      JOIN users u ON p.author_id = u.id
      LEFT JOIN comments c ON p.id = c.post_id
      WHERE p.id = $1
      GROUP BY p.id, u.id;
    `, [id]);

    if (rows.length === 0) return null;
    const r = rows[0];
    return {
      id: r.id,
      title: r.title,
      body: r.body,
      author: { id: r.author_id, displayName: r.author_name },
      commentsCount: r.comments_count,
      createdAt: new Date(r.created_at).toISOString()
    };
  }

  static async create(title: string, body: string, authorId: number): Promise<Post> {
    const { rows: postRows } = await pool.query(
      'INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3) RETURNING id, title, body, created_at, author_id;',
      [title, body, authorId]
    );
    const p = postRows[0];
    const { rows: userRows } = await pool.query('SELECT display_name FROM users WHERE id = $1;', [authorId]);
    
    return {
      id: p.id,
      title: p.title,
      body: p.body,
      author: { id: p.author_id, displayName: userRows[0].display_name },
      commentsCount: 0,
      createdAt: new Date(p.created_at).toISOString()
    };
  }

  static async update(id: number, title?: string, body?: string): Promise<Post> {
    const { rows: current } = await pool.query('SELECT title, body FROM posts WHERE id = $1;', [id]);
    const finalTitle = title !== undefined ? title : current[0].title;
    const finalBody = body !== undefined ? body : current[0].body;

    await pool.query('UPDATE posts SET title = $1, body = $2 WHERE id = $3;', [finalTitle, finalBody, id]);
    return (await this.getById(id))!;
  }

  static async delete(id: number): Promise<boolean> {
    const { rowCount } = await pool.query('DELETE FROM posts WHERE id = $1;', [id]);
    return (rowCount ?? 0) > 0;
  }
}
