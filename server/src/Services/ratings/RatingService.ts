import { RatingRepository } from '../../Database/repositories/ratings/RatingRepository';

const repo = new RatingRepository();

export class RatingService {
  async rate(userId: number, contentId: number, score: number) {
    if (score < 1 || score > 10) throw new Error('Score must be 1..10');
    await repo.upsertRating(userId, contentId, score);
    return await repo.getAverage(contentId);
  }

  async getAverage(contentId: number) {
    return await repo.getAverage(contentId);
  }
}