import { Injectable } from '@angular/core';

import { Mapper } from '@core/utils/mapper';
import { Task } from '@domain/entities/task.entity';

@Injectable({
  providedIn: 'root',
})
export class TaskMapper extends Mapper<any, Task> {
  mapFrom(param: any): Task {
    return new Task(
      param.id,
      param.title,
      param.description,
      param.completed,
      new Date(param.createdAt),
      new Date(param.updatedAt)
    );
  }

  mapTo(param: Task): any {
    return {
      id: param.id,
      title: param.title,
      description: param.description,
      completed: param.completed,
      createdAt: param.createdAt.toISOString(),
      updatedAt: param.updatedAt.toISOString(),
    };
  }
}
