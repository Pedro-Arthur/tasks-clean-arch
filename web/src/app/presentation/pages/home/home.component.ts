import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskListComponent } from '@presentation/components/task-list/task-list.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, TaskListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
