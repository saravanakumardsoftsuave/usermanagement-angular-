import { Component, ViewChild, OnInit } from '@angular/core';
import { SidebarComponent } from 'src/app/shared/components/sidebar/sidebar.component';
import { UserService } from 'src/app/core/services/serivces';
@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
    @ViewChild(SidebarComponent) sidebar!: SidebarComponent;
    constructor(private service: UserService)
    {
    }
    CurrentUser: any;
    ngOnInit(): void {
      this.service.getUser().subscribe(user => {
        this.CurrentUser = user;
      });
    }
 
}
