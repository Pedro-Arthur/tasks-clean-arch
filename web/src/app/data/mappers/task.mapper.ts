import { Injectable } from '@angular/core';

import { Mapper } from '@core/utils/mapper';
import { Task } from '@domain/entities/task.entity';

@Injectable({
  providedIn: 'root',
})
export class TaskMapper extends Mapper<any, Task> {
  mapFrom(json: any): Task {
    return new Task(
      json.id,
      json.title,
      json.description,
      json.completed,
      new Date(json.createdAt),
      new Date(json.updatedAt)
    );
  }

  mapTo(task: Task): any {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    };
  }
}
