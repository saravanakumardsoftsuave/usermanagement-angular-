import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/services/serivces';
import { Task, Todoupdate } from 'src/app/shared/models/user.model';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-manager-dashboard',
  templateUrl: './manager-dashboard.component.html',
  styleUrls: ['./manager-dashboard.component.css']
})
export class ManagerDashboardComponent implements OnInit {
  isProfilePage = false;
  isUserListPage = false;
  CurrentUser: any;
  isEditMode = false;
  currentTaskId: number | null = null;
  activeTasks: Task[] = [];
  completedTasks: Task[] = [];
  openAddTaskModal = false;
   
  newTask: Task = {
    id: 0,
    title: '',
    description: '',
  };
  updateTaskData: Todoupdate = {
    title: '',
    description: '',
  };

  constructor(
    private service: UserService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.service.getUser().subscribe(user => {
      this.CurrentUser = user;
      this.loadTasks();
    this.isProfilePage=this.router.url.includes('/manager/profile');
  this.isUserListPage=this.router.url.includes('/manager/user-list');

    });
  }
    
   
  
  addTask(task: Task): void {
    this.service.Todocreate(task).subscribe({
      next: (res: any) => {
        this.openAddTaskModal = false;
        this.newTask = {
          id: 0,
          title: '',
          description: '',
        };
        this.loadTasks();
      },
      error: (err) => {
        console.error('Error adding task:', err);
      }
    });
  }

  onMarkComplete(task: Task): void {
    if (!task.id) return;
    this.service.marksComplete(task.id).subscribe({
      next: () => {
        this.activeTasks = this.activeTasks.filter(t => t.id !== task.id);
        this.completedTasks.unshift(task);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  updateTask(): void {
    if (this.currentTaskId !== null) {
      this.service.TodoUpdate(this.currentTaskId, this.newTask).subscribe({
        next: (res: any) => {
          this.closeModal();
          this.loadTasks();
        },
        error: (err) => {
          console.error('Error updating task:', err);
        }
      });
    }
  }

  saveTask(): void {
    if (this.isEditMode) {
      this.updateTask();
    } else {
      this.addTask(this.newTask);
    }
  }

  deleteTask(id: number): void {
    this.service.DeleteTodo(id).subscribe({
      next: (res: any) => {
        this.loadTasks();
      },
      error: (err) => {
        console.error('Error deleting task:', err);
      }
    });
  }

  loadTasks(): void {
    this.service.Todoget().subscribe({
      next: (res: any) => {
        this.activeTasks = res.data;
      }
    });
    this.service.Todogetcompleted().subscribe({
      next: (res: any) => {
        this.completedTasks = res.data;
      }
    });
  }

  openEditModal(task: any): void {
    this.isEditMode = true;
    this.currentTaskId = task.id;
    this.newTask = {
      id: task.id,
      title: task.title,
      description: task.description
    };
    this.openAddTaskModal = true;
  }

  openAddTaskModalClick(): void {
    this.openAddTaskModal = true;
    this.isEditMode = false;
  }

  closeModal(): void {
    this.openAddTaskModal = false;
    this.isEditMode = false;
    this.currentTaskId = null;
    this.newTask = {
      id: 0,
      title: '',
      description: '',
    };
  }

  goToTodoList(): void {
    this.isProfilePage = false;
    this.isUserListPage = false;
    this.router.navigate(['/manager/todo-list']);
  }

  goToUserList(): void {
    this.isUserListPage = true;
    this.isProfilePage = false;
    this.router.navigate(['/manager/user-list']);
  }

  goToProfile(): void {
    this.isProfilePage = true;
    this.isUserListPage = false;
    this.router.navigate(['/manager/profile']);
  }
}