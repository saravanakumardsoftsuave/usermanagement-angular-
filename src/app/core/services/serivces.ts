import { environment } from "src/app/environment/environment.component";
import { Injectable } from "@angular/core";
import { User } from "src/app/shared/models/user.model";
import { HttpClient } from "@angular/common/http";
import { UpdateUser } from "src/app/shared/models/user.model";
import { Task } from "src/app/shared/models/user.model";
import { login } from "src/app/shared/models/user.model";
import { HttpHeaders } from "@angular/common/http";
@Injectable({
    providedIn:'root'
})

export class UserService
{
    private base= environment.apiBaseUrl
    
    constructor(private http: HttpClient){}

    CreateUser(user: User)
    {
        return this.http.post(`${this.base}/createuser`, user);
    }
  loginUser(logiN: login) {
  const body = new URLSearchParams();
  body.set('username', logiN.username);
  body.set('password', logiN.password);

  const httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    })
  };

  return this.http.post(`${this.base}/login`, body.toString(), httpOptions);
}
    getUser(){
        return this.http.get(`${this.base}/me`);
    }

    getAll()
    {
        return this.http.get(`${this.base}/allusers`);
    }

    getOneUser(id: number)
    {
         return this.http.get(`${this.base}/getuser/${id}`);
    }

    UpdateOne(id: number, update:UpdateUser)
    {
        return this.http.put(`${this.base}/updateuser/${id}`, update);
    }

    DeleteOne(id: number)
    {
        return this.http.delete(`${this.base}/deleteuser/${id}`);
    }

    Todocreate(task: Task)
    {
        return this.http.post(`${this.base}/todo`, task);
    }

    Todoget()
    {
        return this.http.get(`${this.base}/gettodo`);
    }
    TodoUpdate(todo_id: number,task: Task)
    {
        return this.http.put(`${this.base}/todoupdate/${todo_id}`,task);
    }
    DeleteTodo(todo_id: number)
    {
        return this.http.delete(`${this.base}/deletetodo/${todo_id}`);
    }
    Getrevokeusers()
    {
        return this.http.get(`${this.base}/allRevoke`)
    }
    Revoke(id: number)
    {
        return this.http.put(`${this.base}/revokeuser/${id}`,{});
    }
    editCurrentUser(id: number, update: UpdateUser) {
      return this.http.put(`${this.base}/current/${id}`, update);
    }
    Todogetcompleted()
    {
        return this.http.get(`${this.base}/todo_list`);
    }
    marksComplete(id: number)
    {
        return this.http.put(`${this.base}/markscomplete/${id}`,{});
    }
}  