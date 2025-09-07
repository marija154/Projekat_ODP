 import { IContentRepository } from '../../Domain/repositories/IContentRepository';
import { Content } from '../../Domain/models/Content';

export class ContentService {
  constructor(private repo: IContentRepository) {}

  async create(content: Content): Promise<Content> {
    return await this.repo.create(content);
  }

  async getById(id: number): Promise<Content | null> {
    return await this.repo.getById(id);
  }

  async getAll(): Promise<Content[]> {
    return await this.repo.getAll();
  }

  async update(content: Content): Promise<Content | null> {
    return await this.repo.update(content);
  }

  async delete(id: number): Promise<boolean> {
    return await this.repo.delete(id);
  }
}