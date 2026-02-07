import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from "../../core/services/auth.service";
import { UserService } from 'src/app/core/services/serivces';
import { filter } from 'rxjs';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
    
  loginForm: FormGroup;
  isSignupPage: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: UserService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username  : ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  login() {
    if (this.loginForm.invalid) {
      return;
    }

 
    this.authService.loginUser(this.loginForm.value).subscribe({
      next: (res: any)=>{
        if (confirm('Login Successful')) {
        localStorage.setItem('token',  res.access_token);
        localStorage.setItem('role', res.role)

      if (res.role === 'Admin') {
        this.router.navigate(['/admin']);
      } else if (res.role === 'Manager') {
        this.router.navigate(['/manager']);
      } else if (res.role === 'User') {
        this.router.navigate(['/user']);
      }
    }
  }
  ,
    error: (err) => {
      console.error('Login failed', err);
    }
  });
}
goToSignup() {
  this.router.navigate(['/signup']);
}




  

}

