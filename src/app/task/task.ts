import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [NgIf],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class TaskComponent {
  @Input() taskTitle = 'New Task';
  @Input() isDone = false;

  @Output() doneChange = new EventEmitter<void>();

  markAsDone() {
    // ننجموا نبدّل Local UI
    this.isDone = true;
    // و نبعثوا إشعار للوالد باش يحدّث الداتا الأصلية
    this.doneChange.emit();
  }
}
