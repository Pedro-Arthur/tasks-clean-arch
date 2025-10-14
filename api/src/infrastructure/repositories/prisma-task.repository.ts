import { Injectable } from '@nestjs/common';
import { Task } from '../../domain/entities/task.entity';
import type { TaskRepository } from '../../domain/repositories/task.repository.interface';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class PrismaTaskRepository implements TaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return tasks.map(
      (task) =>
        new Task(
          task.title,
          task.description || undefined,
          task.completed,
          task.id,
          task.createdAt,
          task.updatedAt,
        ),
    );
  }

  async findById(id: number): Promise<Task | null> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) return null;

    return new Task(
      task.title,
      task.description || undefined,
      task.completed,
      task.id,
      task.createdAt,
      task.updatedAt,
    );
  }

  async create(task: Task): Promise<Task> {
    const createdTask = await this.prisma.task.create({
      data: {
        title: task.title,
        description: task.description,
        completed: task.completed,
      },
    });

    return new Task(
      createdTask.title,
      createdTask.description || undefined,
      createdTask.completed,
      createdTask.id,
      createdTask.createdAt,
      createdTask.updatedAt,
    );
  }

  async update(id: number, taskData: Partial<Task>): Promise<Task | null> {
    try {
      const updatedTask = await this.prisma.task.update({
        where: { id },
        data: {
          ...(taskData.title && { title: taskData.title }),
          ...(taskData.description !== undefined && {
            description: taskData.description,
          }),
          ...(taskData.completed !== undefined && {
            completed: taskData.completed,
          }),
        },
      });

      return new Task(
        updatedTask.title,
        updatedTask.description || undefined,
        updatedTask.completed,
        updatedTask.id,
        updatedTask.createdAt,
        updatedTask.updatedAt,
      );
    } catch (error) {
      return null;
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.prisma.task.delete({
        where: { id },
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}