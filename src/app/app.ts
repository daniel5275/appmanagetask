import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // ⬅️ مهم
import { TaskComponent } from './task/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskComponent], // ⬅️ زد FormsModule
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  tasks = [
    { title: 'Learn Angular', done: false },
    { title: 'Build ToDoList App', done: false },
    { title: 'Celebrate!', done: false }
  ];

  newTitle = '';  // ← input model

  addTask() {
    const title = this.newTitle.trim();
    if (!title) return;
    this.tasks.push({ title, done: false });
    this.newTitle = '';
  }
  deleteTask(index: number) {
  this.tasks.splice(index, 1);
}

}
