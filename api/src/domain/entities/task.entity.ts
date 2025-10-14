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

  public markAsCompleted(): Task {
    return new Task(
      this.title,
      this.description,
      true,
      this.id,
      this.createdAt,
      new Date(),
    );
  }

  public markAsIncomplete(): Task {
    return new Task(
      this.title,
      this.description,
      false,
      this.id,
      this.createdAt,
      new Date(),
    );
  }

  public updateTitle(title: string): Task {
    return new Task(
      title,
      this.description,
      this.completed,
      this.id,
      this.createdAt,
      new Date(),
    );
  }

  public updateDescription(description: string): Task {
    return new Task(
      this.title,
      description,
      this.completed,
      this.id,
      this.createdAt,
      new Date(),
    );
  }
}