import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// import { AdminGuard } from './core/guards/role.guard';
import { LoginComponent } from './auth/login/login.component';
import { AdminDashboardComponent } from './dashboard/admin-dashboard/admin-dashboard.component';
import { ManagerDashboardComponent } from './dashboard/manager-dashboard/manager-dashboard.component';
import { UserDashboardComponent } from './dashboard/user-dashboard/user-dashboard.component';
import { UserCreateComponent } from './pages/user-create/user-create.component';
import { UserListComponent } from './pages/user-list/user-list.component';
import { UserRevokeComponent } from './pages/user-revoke/user-revoke.component';
import { ProfileComponent } from './shared/components/profile/profile.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { SignupComponent } from './auth/login/signup/signup.component';
const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent ,
    children: [ { path: 'user-create', component: UserCreateComponent } ]
  },
  {path: 'signup', component: SignupComponent},
  
  {
    path: 'admin',
    component: AdminDashboardComponent,   // sidebar + router-outlet
    // canActivate: [AdminGuard],
    children: [
      { path: 'user-list', component: UserListComponent },
      { path: 'user-create', component: UserCreateComponent },
      { path: 'user-revoke', component: UserRevokeComponent },
   
      { path: 'profile', component: ProfileComponent },
      { path: '', redirectTo: 'user-list', pathMatch: 'full' }
    ]
  },

  { path: 'manager', component: ManagerDashboardComponent ,
    children: [
      { path: 'profile', component: ProfileComponent },
         {path:  'todo-list', component: TodoListComponent},
         { path: 'user-list', component: UserListComponent },
      { path: '', redirectTo: 'todo-list', pathMatch: 'full' }]
  },
    { path: 'user', component: UserDashboardComponent ,
      children: [
        { path: 'profile', component: ProfileComponent },
          {path:  'todo-list', component: TodoListComponent},
        { path: '', redirectTo: 'todo-list', pathMatch: 'full' }] 
    },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
