import { Content } from '../models/Content';

export interface IContentRepository {
  create(content: Content): Promise<Content>;
  getById(id: number): Promise<Content | null>;
  getAll(): Promise<Content[]>;
  update(content: Content): Promise<Content | null>;
  delete(id: number): Promise<boolean>;
}