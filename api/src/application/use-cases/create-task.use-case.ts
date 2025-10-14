import { Injectable, Inject } from '@nestjs/common';
import { Task } from '../../domain/entities/task.entity';
import type { TaskRepository } from '../../domain/repositories/task.repository.interface';
import { CreateTaskDto } from '../dtos/create-task.dto';
import { TASK_REPOSITORY_TOKEN } from '../../tokens';

@Injectable()
export class CreateTaskUseCase {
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