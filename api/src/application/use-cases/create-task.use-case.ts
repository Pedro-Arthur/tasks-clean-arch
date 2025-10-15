import { Injectable, Inject } from '@nestjs/common';

import { Task } from '@domain/entities/task.entity';
import type { TaskRepository } from '@domain/repositories/task.repository.interface';

import { CreateTaskDto } from '@application/dtos/create-task.dto';
import { TASK_REPOSITORY_TOKEN } from '@application/tokens';

import { UseCase } from '@core/interfaces/use-case.interface';

@Injectable()
export class CreateTaskUseCase implements UseCase<CreateTaskDto, Task> {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = new Task(
      createTaskDto.title,
      createTaskDto.description,
      createTaskDto.completed || false,
    );

    return await this.taskRepository.create(task);
  }
}
