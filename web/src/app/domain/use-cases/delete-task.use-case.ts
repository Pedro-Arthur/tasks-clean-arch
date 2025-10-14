import { Injectable, inject } from '@angular/core';

import { Observable } from 'rxjs';

import { UseCase } from '@core/interfaces/use-case.interface';
import { TASK_REPOSITORY_TOKEN } from '@domain/repositories/task.repository';

@Injectable({
  providedIn: 'root',
})
export class DeleteTaskUseCase implements UseCase<number, void> {
  private readonly taskRepository = inject(TASK_REPOSITORY_TOKEN);

  execute(params: number): Observable<void> {
    return this.taskRepository.delete(params);
  }
}
