import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import { CreateTaskDto, UpdateTaskDto } from '@application/dtos';
import {
  CreateTaskUseCase,
  DeleteTaskUseCase,
  GetAllTasksUseCase,
  GetTaskByIdUseCase,
  UpdateTaskUseCase,
} from '@application/use-cases';

@Controller('tasks')
export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly getAllTasksUseCase: GetAllTasksUseCase,
    private readonly getTaskByIdUseCase: GetTaskByIdUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  @Get()
  async findAll() {
    return await this.getAllTasksUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const task = await this.getTaskByIdUseCase.execute(id);

    if (!task) {
      throw new NotFoundException('Tarefa não encontrada');
    }

    return task;
  }

  @Post()
  async create(@Body() createTaskDto: CreateTaskDto) {
    return await this.createTaskUseCase.execute(createTaskDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    try {
      return await this.updateTaskUseCase.execute({ id, updateTaskDto });
    } catch {
      throw new NotFoundException('Tarefa não encontrada');
    }
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    try {
      await this.deleteTaskUseCase.execute(id);

      return { message: 'Tarefa deletada com sucesso' };
    } catch {
      throw new NotFoundException('Tarefa não encontrada');
    }
  }
}
