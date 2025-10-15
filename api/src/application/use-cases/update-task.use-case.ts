import { Injectable, Inject } from '@nestjs/common';

import type { Task } from '@domain/entities/task.entity';
import type { TaskRepository } from '@domain/repositories/task.repository.interface';

import type { UpdateTaskDto } from '@application/dtos/update-task.dto';
import { TASK_REPOSITORY_TOKEN } from '@application/tokens';

import { UseCase } from '@core/interfaces/use-case.interface';

export interface UpdateTaskParams {
  id: number;
  updateTaskDto: UpdateTaskDto;
}

@Injectable()
export class UpdateTaskUseCase implements UseCase<UpdateTaskParams, Task> {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(params: UpdateTaskParams): Promise<Task> {
    return await this.taskRepository.update(params.id, params.updateTaskDto);
  }
}
