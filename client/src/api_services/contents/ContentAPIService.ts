import axios from "axios";
import type { ContentDto } from "../types/ContentDto";
import type { IContentAPIService } from "./IContentAPIService";

const API_URL = "http://localhost:4000/api/v1/contents";

export const contentService: IContentAPIService = {
  list: async (): Promise<ContentDto[]> => {
    const response = await axios.get<ContentDto[]>(API_URL);
    return response.data;
  },
  get: async (id: number): Promise<ContentDto> => {
    const response = await axios.get<ContentDto>(`${API_URL}/${id}`);
    return response.data;
  },
  create: async (content: Partial<ContentDto>): Promise<ContentDto> => {
    const response = await axios.post<ContentDto>(API_URL, content);
    return response.data;
  },
  update: async (id: number, content: Partial<ContentDto>): Promise<ContentDto> => {
    const response = await axios.put<ContentDto>(`${API_URL}/${id}`, content);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },
};

