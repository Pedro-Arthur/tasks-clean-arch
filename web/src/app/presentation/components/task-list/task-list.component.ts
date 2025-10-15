import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Task } from '@domain/entities/task.entity';
import { GetAllTasksUseCase } from '@domain/use-cases/get-all-tasks.use-case';
import { CreateTaskUseCase } from '@domain/use-cases/create-task.use-case';
import { UpdateTaskUseCase } from '@domain/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '@domain/use-cases/delete-task.use-case';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent implements OnInit {
  private readonly getAllTasksUseCase = inject(GetAllTasksUseCase);
  private readonly createTaskUseCase = inject(CreateTaskUseCase);
  private readonly updateTaskUseCase = inject(UpdateTaskUseCase);
  private readonly deleteTaskUseCase = inject(DeleteTaskUseCase);

  protected readonly tasks = signal<Task[]>([]);
  protected readonly isLoading = signal<boolean>(false);
  protected readonly editingTaskId = signal<number | null>(null);

  protected newTask = {
    title: '',
    description: '',
  };

  protected editTask = {
    title: '',
    description: '',
  };

  ngOnInit(): void {
    this.loadTasks();
  }

  private loadTasks(): void {
    this.isLoading.set(true);

    this.getAllTasksUseCase.execute().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Erro ao carregar tarefas:', error);
        this.isLoading.set(false);
      },
    });
  }

  protected createTask(): void {
    if (!this.newTask.title.trim()) return;

    this.isLoading.set(true);

    this.createTaskUseCase
      .execute({
        title: this.newTask.title.trim(),
        description: this.newTask.description.trim() || undefined,
      })
      .subscribe({
        next: (task) => {
          this.tasks.update((tasks) => [...tasks, task]);
          this.newTask = { title: '', description: '' };
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Erro ao criar tarefa:', error);
          this.isLoading.set(false);
        },
      });
  }

  protected startEdit(task: Task): void {
    this.editingTaskId.set(task.id);

    this.editTask = {
      title: task.title,
      description: task.description || '',
    };
  }

  protected cancelEdit(): void {
    this.editingTaskId.set(null);

    this.editTask = { title: '', description: '' };
  }

  protected updateTask(id: number): void {
    if (!this.editTask.title.trim()) return;

    this.updateTaskUseCase
      .execute({
        id,
        request: {
          title: this.editTask.title.trim(),
          description: this.editTask.description.trim() || undefined,
        },
      })
      .subscribe({
        next: (updatedTask) => {
          this.tasks.update((tasks) =>
            tasks.map((task) => (task.id === id ? updatedTask : task))
          );

          this.editingTaskId.set(null);

          this.editTask = { title: '', description: '' };
        },
        error: (error) => {
          console.error('Erro ao atualizar tarefa:', error);
        },
      });
  }

  protected toggleCompleted(task: Task): void {
    this.updateTaskUseCase
      .execute({
        id: task.id,
        request: {
          completed: !task.completed,
        },
      })
      .subscribe({
        next: (updatedTask) => {
          this.tasks.update((tasks) =>
            tasks.map((t) => (t.id === task.id ? updatedTask : t))
          );
        },
        error: (error) => {
          console.error('Erro ao atualizar status da tarefa:', error);
        },
      });
  }

  protected deleteTask(id: number): void {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;

    this.deleteTaskUseCase.execute(id).subscribe({
      next: () => {
        this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
      },
      error: (error) => {
        console.error('Erro ao excluir tarefa:', error);
      },
    });
  }
}
