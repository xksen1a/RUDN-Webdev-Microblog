import pool from '../db/client.ts';
import { User } from '../types/index.ts';

export class UserRepository {
  static async getAll(): Promise<User[]> {
    const { rows } = await pool.query(
      'SELECT id, email, display_name, created_at FROM users ORDER BY id ASC;'
    );
    return rows.map(r => ({
      id: r.id,
      email: r.email,
      displayName: r.display_name,
      createdAt: new Date(r.created_at).toISOString()
    }));
  }

  static async getById(id: number): Promise<User | null> {
    const { rows } = await pool.query(
      'SELECT id, email, display_name, created_at FROM users WHERE id = $1;',
      [id]
    );
    if (rows.length === 0) return null;
    const r = rows[0];
    return {
      id: r.id,
      email: r.email,
      displayName: r.display_name,
      createdAt: new Date(r.created_at).toISOString()
    };
  }

  static async getByEmail(email: string): Promise<User | null> {
    const { rows } = await pool.query(
      'SELECT id, email, display_name, created_at FROM users WHERE email = $1;',
      [email]
    );
    if (rows.length === 0) return null;
    const r = rows[0];
    return {
      id: r.id,
      email: r.email,
      displayName: r.display_name,
      createdAt: new Date(r.created_at).toISOString()
    };
  }

  static async create(email: string, displayName: string): Promise<User> {
    const { rows } = await pool.query(
      'INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING id, email, display_name, created_at;',
      [email, displayName]
    );
    const r = rows[0];
    return {
      id: r.id,
      email: r.email,
      displayName: r.display_name,
      createdAt: new Date(r.created_at).toISOString()
    };
  }

  static async update(id: number, email?: string, displayName?: string): Promise<User> {
    const { rows: current } = await pool.query('SELECT email, display_name FROM users WHERE id = $1;', [id]);
    const finalEmail = email !== undefined ? email : current[0].email;
    const finalDisplayName = displayName !== undefined ? displayName : current[0].display_name;

    const { rows } = await pool.query(
      'UPDATE users SET email = $1, display_name = $2 WHERE id = $3 RETURNING id, email, display_name, created_at;',
      [finalEmail, finalDisplayName, id]
    );
    const r = rows[0];
    return {
      id: r.id,
      email: r.email,
      displayName: r.display_name,
      createdAt: new Date(r.created_at).toISOString()
    };
  }

  static async delete(id: number): Promise<boolean> {
    const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1;', [id]);
    return (rowCount ?? 0) > 0;
  }
}
