import { Request, Response } from 'express';
import { ContentService } from '../../Services/contents/ContentService';
import { Content } from '../../Domain/models/Content';

export class ContentController {
  constructor(private service: ContentService) {}

  async create(req: Request, res: Response) {
    try {
      const payload = req.body as Content;
      if (req.user && req.user.id) payload.created_by = req.user.id;
      const created = await this.service.create(payload);
      res.status(201).json(created);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const payload = req.body as Content;
      payload.id = id;
      const updated = await this.service.update(payload);
      if (!updated) return res.status(404).json({ error: 'Not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const deleted = await this.service.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Not found' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const content = await this.service.getById(id);
      if (!content) return res.status(404).json({ error: 'Not found' });
      res.json(content);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  async list(req: Request, res: Response) {
    try {
      const contents = await this.service.getAll();
      res.json(contents);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
}