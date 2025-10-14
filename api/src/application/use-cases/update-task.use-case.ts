import { Injectable, Inject } from '@nestjs/common';
import type { Task } from '../../domain/entities/task.entity';
import type { TaskRepository } from '../../domain/repositories/task.repository.interface';
import type { UpdateTaskDto } from '../dtos/update-task.dto';
import { TASK_REPOSITORY_TOKEN } from '../../tokens';

@Injectable()
export class UpdateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY_TOKEN)
    private readonly taskRepository: TaskRepository,
  ) {}

  async execute(id: number, updateTaskDto: UpdateTaskDto): Promise<Task | null> {
    return await this.taskRepository.update(id, updateTaskDto);
  }
}