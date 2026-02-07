import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { UserService } from 'src/app/core/services/serivces';
import { Task, Todoupdate } from 'src/app/shared/models/user.model';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  CurrentUser: any;
  isEditMode = false;
  currentTaskId: number | null = null;
  activeTasks: Task[] = [];
  completedTasks: Task[] = [];
  openAddTaskModal = false;
  isProfilePage = false;
   
  newTask: Task = {
    id: 0,
    title: '',
    description: '',
  };
  updateTaskData: Todoupdate = {
    title: '',
    description: '',
  };

  constructor(private service: UserService, private router: Router) {}

  ngOnInit(): void {
    this.service.getUser().subscribe(user => {
      this.CurrentUser = user;
      this.loadTasks();
    });

    // Detect when on profile page
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        this.isProfilePage = event.url.includes('/user/profile');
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

 
      this.activeTasks = [];
      this.completedTasks = [];
      setTimeout(() => {
        this.loadTasks();
      }, 100);

    },
    error: (err) => {
      console.error('Error marking complete:', err);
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
    this.router.navigate(['/user/todo-list']);
  }

  goToProfile(): void {
    this.isProfilePage = true;
    this.router.navigate(['/user/profile']);
  }
}