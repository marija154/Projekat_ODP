import { IContentRepository } from '../../../Domain/repositories/IContentRepository';
import { Content } from '../../../Domain/models/Content';
import db from '../../connection/DbConnectionPool';

export class ContentRepository implements IContentRepository {
  async create(content: Content): Promise<Content> {
    const sql = 'INSERT INTO contents (title, description, created_by) VALUES (?, ?, ?)';
    const [result]: any = await db.execute(sql, [content.title, content.description, content.created_by]);
    content.id = result.insertId;
    return content;
  }

  async getById(id: number): Promise<Content | null> {
    const sql = 'SELECT * FROM contents WHERE id = ?';
    const [rows]: any = await db.execute(sql, [id]);
    if (rows.length === 0) return null;
    const row = rows[0];
    return new Content(row.id, row.title, row.description, row.created_by);
  }

  async getAll(): Promise<Content[]> {
    const sql = 'SELECT * FROM contents';
    const [rows]: any = await db.execute(sql);
    return rows.map((row: any) => new Content(row.id, row.title, row.description, row.created_by));
  }

  async update(content: Content): Promise<Content | null> {
    const sql = 'UPDATE contents SET title = ?, description = ? WHERE id = ?';
    const [result]: any = await db.execute(sql, [content.title, content.description, content.id]);
    if (result.affectedRows === 0) return null;
    return content;
  }

  async delete(id: number): Promise<boolean> {
    const sql = 'DELETE FROM contents WHERE id = ?';
    const [result]: any = await db.execute(sql, [id]);
    return result.affectedRows > 0;
  }
}