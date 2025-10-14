export class Task {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly description: string | null,
    public readonly completed: boolean,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  static fromJson(json: any): Task {
    return new Task(
      json.id,
      json.title,
      json.description,
      json.completed,
      new Date(json.createdAt),
      new Date(json.updatedAt)
    );
  }

  toJson(): any {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      completed: this.completed,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }
}