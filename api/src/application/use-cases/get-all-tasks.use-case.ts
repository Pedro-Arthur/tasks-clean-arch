import { Injectable, Inject } from '@nestjs/common';

import type { Task } from '@domain/entities/task.entity';
import type { TaskRepository } from '@domain/repositories/task.repository.interface';

import { TASK_REPOSITORY_TOKEN } from '@application/tokens';

import { UseCaseNoParams } from '@core/interfaces/use-case.interface';

@Injectable()
export class GetAllTasksUseCase implements UseCaseNoParams<Task[]> {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(): Promise<Task[]> {
    return await this.taskRepository.findAll();
  }
}
