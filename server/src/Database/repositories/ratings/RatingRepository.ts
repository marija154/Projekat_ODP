import { IRatingRepository } from '../../../Domain/repositories/IRatingRepository';
import pool from '../../connection/DbConnectionPool';

export class RatingRepository implements IRatingRepository {
  async upsertRating(userId: number, contentId: number, score: number): Promise<void> {
    const sql = `
      INSERT INTO ratings (user_id, content_id, score)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE score = VALUES(score), created_at = CURRENT_TIMESTAMP
    `;
    await pool.execute(sql, [userId, contentId, score]);
  }

  async getAverage(contentId: number): Promise<{ avg_score: number | null; ratings_count: number }> {
    const sql = `SELECT AVG(score) as avg_score, COUNT(*) as ratings_count FROM ratings WHERE content_id = ?`;
    const [rows]: any = await pool.execute(sql, [contentId]);
    return rows[0] || { avg_score: null, ratings_count: 0 };
  }
}
