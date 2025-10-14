import { Injectable, Inject } from '@nestjs/common';
import type { TaskRepository } from '../../domain/repositories/task.repository.interface';
import { TASK_REPOSITORY_TOKEN } from '../../tokens';

@Injectable()
export class DeleteTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(id: number): Promise<boolean> {
    return await this.taskRepository.delete(id);
  }
}