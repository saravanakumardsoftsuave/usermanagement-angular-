import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/services/serivces';
import { Task, Todoupdate } from '../../models/user.model';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  @Input() currentUser: any;
  @Input() activeTasks: Task[] = [];
  @Input() completedTasks: Task[] = [];
  @Input() openAddTaskModal = false;
  @Input() currentTaskId: number | null = null;
  @Input() isEditMode = false;
  @Input() newTask: Task = {
    id: 0,
    title: '',
    description: '',
  };
  @Input() updateTaskData: Todoupdate = {
    title: '',
    description: '',
  };

  @Output() addTaskEvent = new EventEmitter<Task>();
  @Output() markCompleteEvent = new EventEmitter<Task>();
  @Output() editTaskEvent = new EventEmitter<Task>();
  @Output() deleteTaskEvent = new EventEmitter<number>();
  @Output() closeModalEvent = new EventEmitter<void>();
  @Output() updateTaskEvent = new EventEmitter<void>();
  @Output() loadTasksEvent = new EventEmitter<void>();
  @Output() openAddTaskModalEvent = new EventEmitter<void>();

  constructor(private service: UserService) {}

  ngOnInit(): void {
    this.loadTasks();
  
  }

  // Load all tasks on component init
  loadTasks(): void {
    this.loadTasksEvent.emit();
  }

  // Open modal for adding new task
  openAddTaskModalClick(): void {
    this.openAddTaskModalEvent.emit();
  }

  // Open modal for editing task
  openEditModal(task: Task): void {
    this.editTaskEvent.emit(task);
  }

  // Add new task
  addTask(newTask: Task): void {
    this.addTaskEvent.emit(newTask);
  }

  // Mark task as complete
  onMarkComplete(task: Task): void {
    this.markCompleteEvent.emit(task);
    
  }

  updateTask(): void {
    const title = this.newTask?.title ?? '';
    this.updateTaskEvent.emit();
  }

  // Delete task
  deleteTask(taskId: number): void {
      this.deleteTaskEvent.emit(taskId);
  }

  // Close modal
  closeModal(): void {
    this.closeModalEvent.emit();
  }
}