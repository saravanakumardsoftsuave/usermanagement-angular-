import { Component, OnInit, Input } from '@angular/core';
import { UserService } from 'src/app/core/services/serivces';
import { UpdateUser } from 'src/app/shared/models/user.model';
@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {

users: any[] = [];  
selectedUser: any=null;
mode: string='';
currentUserRole: any=null;

constructor(private service: UserService) {}

ngOnInit(): void {
  this.currentUserRole = localStorage.getItem('role');
  this.load();
}

load(): void {
  this.service.getAll().subscribe({
    next: (res: any) => {
      this.users = res.data;
    }
  });
}

  
openModal(user: any, mode: string)
{
  this.selectedUser={ ...user };
  this.mode=mode;

}

closeModal()
{
  this.selectedUser=null;
}

saveEdit(id: number, update: UpdateUser) {
  this.service.UpdateOne(id, update).subscribe({
    next: (res: any) => {
      // const index = this.users.findIndex(u => u.id === id);
      // if (index !== -1) this.users[index] = res.data;
      this.load(); 
      this.closeModal(); 
    }
  });
}


confirmDelete(id: number) {
  this.service.DeleteOne(id).subscribe({
    next: () => {
      this.users = this.users.filter(u => u.id !== id);
      this.closeModal();
    }
  });
}

}