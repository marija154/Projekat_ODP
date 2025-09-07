 export class Content {
  public constructor(
    public id: number = 0,
    public type: 'movie' | 'series' = 'movie',
    public title: string = '',
    public description: string = '',
    public release_date: string = '',
    public cover_url: string = '',
    public genre_id: number | null = null,
    public created_by: number | null = null,
    public created_at: string = ''
  ) {}
}