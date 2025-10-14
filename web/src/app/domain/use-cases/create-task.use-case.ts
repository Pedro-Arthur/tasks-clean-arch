import { Injectable, inject } from '@angular/core';

import { Observable } from 'rxjs';

import { UseCase } from '@core/interfaces/use-case.interface';
import {
  CreateTaskRequest,
  TASK_REPOSITORY_TOKEN,
} from '@domain/repositories/task.repository';
import { Task } from '@domain/entities/task.entity';

@Injectable({
  providedIn: 'root',
})
export class CreateTaskUseCase implements UseCase<CreateTaskRequest, Task> {
  private readonly taskRepository = inject(TASK_REPOSITORY_TOKEN);

  execute(params: CreateTaskRequest): Observable<Task> {
    return this.taskRepository.create(params);
  }
}
