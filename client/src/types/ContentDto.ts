 export interface ContentDto {
  id: number;
  type: "movie" | "series";
  title: string;
  description: string;
  release_date?: string | null;
  cover_url?: string | null;
  genre_id?: number | null;
  created_by?: number | null;
  created_at?: string;
  avgRating?: number | null; // prosečna ocena
}