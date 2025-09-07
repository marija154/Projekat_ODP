export class Rating {
  public constructor(
    public id: number = 0,
    public user_id: number = 0,
    public content_id: number = 0,
    public score: number = 0,
    public created_at: string = ''
  ) {}
}
