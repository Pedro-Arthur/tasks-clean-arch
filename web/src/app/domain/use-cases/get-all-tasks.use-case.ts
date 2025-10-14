import { Injectable, inject } from '@angular/core';

import { Observable } from 'rxjs';

import { UseCaseNoParams } from '@core/interfaces/use-case.interface';
import { TASK_REPOSITORY_TOKEN } from '@domain/repositories/task.repository';
import { Task } from '@domain/entities/task.entity';

@Injectable({
  providedIn: 'root',
})
export class GetAllTasksUseCase implements UseCaseNoParams<Task[]> {
  private readonly taskRepository = inject(TASK_REPOSITORY_TOKEN);

  execute(): Observable<Task[]> {
    return this.taskRepository.findAll();
  }
}
