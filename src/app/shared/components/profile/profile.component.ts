import { Component, Input, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/services/serivces';
import { updateProfile } from '../../models/user.model'; 
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
   @Input()
  CurrentUser: any;
  showEditPopup = false;
  editUser!: updateProfile;
  activeSection: 'personal' | 'address' | 'employee' = 'personal';

  constructor(private service: UserService, private router: Router) {}
ngOnInit(): void {
      this.service.getUser().subscribe(user => {
        this.CurrentUser = user;
      });
    }

  openEditPopup(): void {
    // Map CurrentUser → updateProfile
    this.editUser = {
      first_name: this.CurrentUser.first_name,
      last_name: this.CurrentUser.last_name,
      username: this.CurrentUser.username,
      email: this.CurrentUser.email,
      phone: this.CurrentUser.phone,
      gender: this.CurrentUser.gender,
      date_of_birth: this.CurrentUser.date_of_birth,
      blood_group: this.CurrentUser.blood_group,
      marital_status: this.CurrentUser.marital_status,
      nationality: this.CurrentUser.nationality,

      address_line1: this.CurrentUser.address_line1,
      address_line2: this.CurrentUser.address_line2,
      city: this.CurrentUser.city,
      state: this.CurrentUser.state,
      country: this.CurrentUser.country,
      pincode: this.CurrentUser.pincode,

      employee_id: this.CurrentUser.employee_id,
      department: this.CurrentUser.department,
      designation: this.CurrentUser.designation,
      joining_date: this.CurrentUser.joining_date,
      work_location: this.CurrentUser.work_location,
      qualification: this.CurrentUser.qualification,
      experience_years: this.CurrentUser.experience_years,
      skills: this.CurrentUser.skills
    };

    this.activeSection = 'personal';
    this.showEditPopup = true;
  }
  logout()
    {
      localStorage.clear();
      this.router.navigate(['/login']);
    }
  closePopup(): void {
    this.showEditPopup = false;
  }
   
  saveProfile(): void {
    this.editProfile(this.CurrentUser.id, this.editUser);
  }

  editProfile(id: number, update: updateProfile) {
    this.service.editCurrentUser(id, update).subscribe({
      next: (res: any) => {
        this.CurrentUser = res.data;
        this.closePopup();
      },
      error: (err) => {
        console.error('Profile update failed', err);
      }
    });
  }
}
