import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskListComponent } from '@presentation/components/task-list.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, TaskListComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-task-list></app-task-list>
    </div>
  `,
})
export class HomeComponent {}
