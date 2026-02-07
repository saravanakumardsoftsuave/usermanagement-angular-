import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/services/serivces';

@Component({
  selector: 'app-user-revoke',
  templateUrl: './user-revoke.component.html',
  styleUrls: ['./user-revoke.component.css']
})
export class UserRevokeComponent {
     
  constructor(private service: UserService)
  {
  }
  users :any[]=[]
  ngOnInit(): void
  {
    this.load()
  }

  load()
  {
    this.service.Getrevokeusers().subscribe({
      next: (res: any)=>{
          this.users=res.data
      }
    });
  }
  revokeUser(id: number){
    this.service.Revoke(id).subscribe({
      next: (res: any)=>{
         this.users=this.users.filter(u => u.id !== id)
      }
    });
  }
}
