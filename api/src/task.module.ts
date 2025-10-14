import { Module } from '@nestjs/common';
import { TaskController } from './presentation/controllers/task.controller';
import { CreateTaskUseCase } from './application/use-cases/create-task.use-case';
import { GetAllTasksUseCase } from './application/use-cases/get-all-tasks.use-case';
import { GetTaskByIdUseCase } from './application/use-cases/get-task-by-id.use-case';
import { UpdateTaskUseCase } from './application/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from './application/use-cases/delete-task.use-case';
import { PrismaTaskRepository } from './infrastructure/repositories/prisma-task.repository';
import { PrismaService } from './infrastructure/database/prisma.service';
import { TASK_REPOSITORY_TOKEN } from './tokens';

@Module({
  controllers: [TaskController],
  providers: [
    PrismaService,
    {
      provide: TASK_REPOSITORY_TOKEN,
      useClass: PrismaTaskRepository,
    },
    CreateTaskUseCase,
    GetAllTasksUseCase,
    GetTaskByIdUseCase,
    UpdateTaskUseCase,
    DeleteTaskUseCase,
  ],
})
export class TaskModule {}