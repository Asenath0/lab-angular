import { Component } from '@angular/core';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import {FormsModule} from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';

@Component({
  selector: 'app-tasks',
  imports: [
    FormsModule
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  tasks: Task[] = [];
  newTask: Task = {};
  isProcessing: boolean = false;

  constructor(
    private ts: TasksService
  ) {}

   ngOnInit(): void {
    this.ts.index().subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (err) => {
        console.error('Failed to load tasks', err);
      }
    });
  }

  addTask() {
    if (this.newTask.title === undefined) {
      return;
    }

    this.newTask.completed = false
    this.newTask.archived = false

    this.tasks.unshift(this.newTask)

    this.ts.post(this.newTask).subscribe((task: Task) => {
      this.newTask = {};
      this.ngOnInit();
    })
  }

  handleChange(task: Task) {
    this.ts.put(task).subscribe({
      error: err => {
        alert(err)
        this.ngOnInit()
      }
    })
  }

  archiveCompleted() {
    const observables: Observable<any>[] = [];
    for (const task of this.tasks) {
      if (!task.completed) {
        continue;
      }
      
      task.archived = true;
      observables.push(this.ts.put(task));
    }

    forkJoin(observables).subscribe(() => {
      this.ngOnInit();
    })
  }
}
