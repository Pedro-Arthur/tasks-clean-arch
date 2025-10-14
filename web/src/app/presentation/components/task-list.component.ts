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
  template: `
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <h1 class="text-3xl font-bold text-gray-800 mb-8 text-center">
        Gerenciador de Tarefas
      </h1>

      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">Nova Tarefa</h2>
        <form (ngSubmit)="createTask()" class="space-y-4">
          <div>
            <label
              for="title"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Título
            </label>
            <input
              type="text"
              id="title"
              [(ngModel)]="newTask.title"
              name="title"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite o título da tarefa"
            />
          </div>
          <div>
            <label
              for="description"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Descrição
            </label>
            <textarea
              id="description"
              [(ngModel)]="newTask.description"
              name="description"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite a descrição da tarefa (opcional)"
            ></textarea>
          </div>
          <button
            type="submit"
            [disabled]="!newTask.title.trim() || isLoading()"
            class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {{ isLoading() ? 'Criando...' : 'Criar Tarefa' }}
          </button>
        </form>
      </div>

      <div class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">
          Tarefas ({{ tasks().length }})
        </h2>

        @if (tasks().length === 0) {
        <div class="text-center py-8 text-gray-500">
          <p class="text-lg">Nenhuma tarefa encontrada</p>
          <p class="text-sm">Crie sua primeira tarefa acima!</p>
        </div>
        } @else { @for (task of tasks(); track task.id) {
        <div
          class="bg-white rounded-lg shadow-md p-6 border-l-4"
          [class]="task.completed ? 'border-green-500' : 'border-blue-500'"
        >
          @if (editingTask() === task.id) {
          <form (ngSubmit)="updateTask(task.id)" class="space-y-4">
            <div>
              <input
                type="text"
                [(ngModel)]="editTask.title"
                name="editTitle"
                required
                class="w-full text-lg font-semibold px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <textarea
                [(ngModel)]="editTask.description"
                name="editDescription"
                rows="2"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <div class="flex justify-end space-x-2">
              <button
                type="button"
                (click)="cancelEdit()"
                class="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Salvar
              </button>
            </div>
          </form>
          } @else {
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <h3
                class="text-lg font-semibold mb-2"
                [class]="
                  task.completed
                    ? 'text-gray-500 line-through'
                    : 'text-gray-800'
                "
              >
                {{ task.title }}
              </h3>
              @if (task.description) {
              <p
                class="text-gray-600 mb-3"
                [class]="task.completed ? 'line-through' : ''"
              >
                {{ task.description }}
              </p>
              }
              <div class="flex items-center space-x-4 text-sm text-gray-500">
                <span>Criado: {{ formatDate(task.createdAt) }}</span>
                @if (task.updatedAt.getTime() !== task.createdAt.getTime()) {
                <span>Atualizado: {{ formatDate(task.updatedAt) }}</span>
                }
              </div>
            </div>

            <div class="flex items-center space-x-2 ml-4">
              <button
                (click)="toggleCompleted(task)"
                class="px-3 py-1 rounded-full text-sm font-medium transition-colors"
                [class]="
                  task.completed
                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                    : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                "
              >
                {{ task.completed ? 'Concluída' : 'Pendente' }}
              </button>

              <button
                (click)="startEdit(task)"
                class="px-3 py-1 bg-blue-100 text-blue-800 rounded-md hover:bg-blue-200 transition-colors"
              >
                Editar
              </button>

              <button
                (click)="deleteTask(task.id)"
                class="px-3 py-1 bg-red-100 text-red-800 rounded-md hover:bg-red-200 transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
          }
        </div>
        } }
      </div>
    </div>
  `,
})
export class TaskListComponent implements OnInit {
  private readonly getAllTasksUseCase = inject(GetAllTasksUseCase);
  private readonly createTaskUseCase = inject(CreateTaskUseCase);
  private readonly updateTaskUseCase = inject(UpdateTaskUseCase);
  private readonly deleteTaskUseCase = inject(DeleteTaskUseCase);

  tasks = signal<Task[]>([]);
  isLoading = signal(false);
  editingTask = signal<number | null>(null);

  newTask = {
    title: '',
    description: '',
  };

  editTask = {
    title: '',
    description: '',
  };

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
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

  createTask() {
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

  startEdit(task: Task) {
    this.editingTask.set(task.id);
    this.editTask = {
      title: task.title,
      description: task.description || '',
    };
  }

  cancelEdit() {
    this.editingTask.set(null);
    this.editTask = { title: '', description: '' };
  }

  updateTask(id: number) {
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
          this.editingTask.set(null);
          this.editTask = { title: '', description: '' };
        },
        error: (error) => {
          console.error('Erro ao atualizar tarefa:', error);
        },
      });
  }

  toggleCompleted(task: Task) {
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

  deleteTask(id: number) {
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

  formatDate(date: Date): string {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
