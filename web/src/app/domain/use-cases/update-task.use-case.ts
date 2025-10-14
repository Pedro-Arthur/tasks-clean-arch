import { Injectable, inject } from '@angular/core';

import { Observable } from 'rxjs';

import { UseCase } from '@core/interfaces/use-case.interface';
import {
  UpdateTaskRequest,
  TASK_REPOSITORY_TOKEN,
} from '@domain/repositories/task.repository';
import { Task } from '@domain/entities/task.entity';

export interface UpdateTaskParams {
  id: number;
  request: UpdateTaskRequest;
}

@Injectable({
  providedIn: 'root',
})
export class UpdateTaskUseCase implements UseCase<UpdateTaskParams, Task> {
  private readonly taskRepository = inject(TASK_REPOSITORY_TOKEN);

  execute(params: UpdateTaskParams): Observable<Task> {
    return this.taskRepository.update(params.id, params.request);
  }
}
