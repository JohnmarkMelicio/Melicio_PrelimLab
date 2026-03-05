import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  username: string = '';
  password: string = '';
  message: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  login(){

    this.http.get<any[]>("http://localhost:3000/users").subscribe(users => {

      const user = users.find(
        u => u.username === this.username && u.password === this.password
      );

      if(user){
        this.router.navigate(['/home']);
      }else{
        this.message = "Invalid username or password";
      }

    });

  }

}