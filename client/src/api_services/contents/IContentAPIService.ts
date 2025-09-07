import type { ContentDto } from '../types/ContentDto';


export interface IContentAPIService {
  list(): Promise<ContentDto[]>;
  get(id: number): Promise<ContentDto>;
  create(content: Partial<ContentDto>): Promise<ContentDto>;
  update(id: number, content: Partial<ContentDto>): Promise<ContentDto>;
  delete(id: number): Promise<void>;
}