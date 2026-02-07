import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/services/serivces';
import { User } from 'src/app/shared/models/user.model';
import { FormsModule, FormBuilder, FormGroup, FormControl, Validators} from '@angular/forms';
import { Router, NavigationEnd  } from '@angular/router';
import{ filter } from 'rxjs/operators';

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.css']
})
export class UserCreateComponent implements OnInit {
   
  userform!: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  role=localStorage.getItem('role');
  constructor(private service: UserService,
    private form: FormBuilder,private router: Router
  ){
     this.userform=form.group({
  first_name: ['', [Validators.required]],
  last_name: ['', [Validators.required]],
  username: ['', [Validators.required]],
  email: ['', [Validators.required, Validators.email]],
  phone: ['', [Validators.pattern('^[0-9]{10}$')]],
  password: ['', [Validators.required, Validators.minLength(6)]],
  gender: ['', Validators.required],
  date_of_birth: ['', Validators.required],
  blood_group: ['', Validators.required],
  marital_status: ['', Validators.required],
  nationality: ['', Validators.required],
  address_line1: ['', Validators.required],
  address_line2: [''],
  city: ['', Validators.required],
  state: ['', Validators.required],
  country: ['', Validators.required],
  pincode: ['', [Validators.pattern('^[0-9]{5,6}$')]],
  employee_id: ['',Validators.required],
  department: ['', Validators.required],
  designation: ['', Validators.required],
  joining_date: ['', Validators.required],
  work_location: ['', Validators.required],
  qualification: ['', Validators.required],
  experience_years: [
    '',
    [
      Validators.required,
      Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$'),
      Validators.min(0),
      Validators.max(50)
    ]
  ],
  skills: ['', Validators.required],
  role: ['', Validators.required]
});
  }
isSignupPage = false;

ngOnInit(): void {
  this.isSignupPage = this.router.url === '/signup';

  if (this.isSignupPage) {
    this.userform.patchValue({ role: 'User' });
  }
}

isSubmitting = false;

submit() {
  this.errorMessage = '';
  this.successMessage = '';
  
  if (this.userform.invalid) {
    this.errorMessage = 'Please fill in all required fields correctly';
    return;
  }
  
  const data = this.userform.value;
  
  this.isSubmitting = true;
  this.service.CreateUser(data).subscribe({
    next: (response) => {
      this.isSubmitting = false;
      this.successMessage = 'User created successfully!';
      if (this.role !== 'Admin') {
        this.router.navigate(['/login']);
      }
      this.userform.reset();
      
    },
      error: (err) => {
    this.isSubmitting = false;
    console.error('Backend error:', err);
    alert(err.error.detail || 'Something went wrong');
  }
  });
}
}