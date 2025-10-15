import { Injectable, Inject } from '@nestjs/common';

import type { TaskRepository } from '@domain/repositories/task.repository.interface';

import { TASK_REPOSITORY_TOKEN } from '@application/tokens';

import { UseCase } from '@core/interfaces/use-case.interface';

@Injectable()
export class DeleteTaskUseCase implements UseCase<number, void> {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(id: number): Promise<void> {
    await this.taskRepository.delete(id);
  }
}
