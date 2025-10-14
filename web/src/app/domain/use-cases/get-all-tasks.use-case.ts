import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskRepository } from '../repositories/task.repository';
import { Task } from '../entities/task.entity';

@Injectable({
  providedIn: 'root'
})
export class GetAllTasksUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(): Observable<Task[]> {
    return this.taskRepository.findAll();
  }
}
