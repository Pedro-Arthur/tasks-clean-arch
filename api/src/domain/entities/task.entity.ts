export class Task {
  public readonly id?: number;
  public readonly title: string;
  public readonly description?: string;
  public readonly completed: boolean;
  public readonly createdAt?: Date;
  public readonly updatedAt?: Date;

  constructor(
    title: string,
    description?: string,
    completed: boolean = false,
    id?: number,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
