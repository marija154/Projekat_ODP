import { Rating } from '../models/Rating';

export interface IRatingRepository {
  upsertRating(userId: number, contentId: number, score: number): Promise<void>;
  getAverage(contentId: number): Promise<{ avg_score: number | null; ratings_count: number }>;
}