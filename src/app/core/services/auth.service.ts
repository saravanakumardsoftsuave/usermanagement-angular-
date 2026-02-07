import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private users: any[] = [];

  login(data: any) {
    if (data.username && data.password) {
      localStorage.setItem('role', data.role);
      return true;
    }
    return false;
  }

  getRole() {
    return localStorage.getItem('role');
  }

  logout() {
    localStorage.clear();
  }

  Getusers()
  {
    return this.users
  }



}
