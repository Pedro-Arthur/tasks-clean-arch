import { Injectable, Inject } from '@nestjs/common';

import type { Task } from '@domain/entities/task.entity';
import type { TaskRepository } from '@domain/repositories/task.repository.interface';

import { TASK_REPOSITORY_TOKEN } from '@application/tokens';

import { UseCase } from '@core/interfaces/use-case.interface';

@Injectable()
export class GetTaskByIdUseCase implements UseCase<number, Task | null> {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(id: number): Promise<Task | null> {
    return await this.taskRepository.findById(id);
  }
}
