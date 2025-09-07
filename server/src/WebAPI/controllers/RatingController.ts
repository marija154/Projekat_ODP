import { Request, Response } from 'express';
import { RatingService } from '../../Services/ratings/RatingService';

const service = new RatingService();

export class RatingController {
  async rate(req: Request, res: Response) {
    try {
      const contentId = Number(req.params.id);
      const { score } = req.body;
      // require authenticated user
      const user = req.user;
      if (!user || !user.id) return res.status(401).json({ error: 'Unauthorized' });
      const result = await service.rate(user.id, contentId, Number(score));
      res.json({ avg: result.avg_score, count: result.ratings_count });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAverage(req: Request, res: Response) {
    try {
      const contentId = Number(req.params.id);
      const result = await service.getAverage(contentId);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
}