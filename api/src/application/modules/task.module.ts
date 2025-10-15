import { Module } from '@nestjs/common';

import { TaskController } from '@presentation/controllers';

import {
  CreateTaskUseCase,
  DeleteTaskUseCase,
  GetAllTasksUseCase,
  GetTaskByIdUseCase,
  UpdateTaskUseCase,
} from '@application/use-cases';
import { TASK_REPOSITORY_TOKEN } from '@application/tokens';

import { PrismaService } from '@infrastructure/database';
import { PrismaTaskRepository } from '@infrastructure/repositories';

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
