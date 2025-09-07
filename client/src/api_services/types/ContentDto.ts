 export interface ContentDto {
  id: number;
  type: 'movie' | 'series';
  title: string;
  description: string;
  cover_url?: string; // sada je opcionalno
  release_date?: string;
  genre_id?: number;
  created_by?: number;
  created_at?: string;
  avgRating?: number;
}