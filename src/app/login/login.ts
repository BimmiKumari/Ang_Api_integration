import { Component } from '@angular/core';
import { Authservice } from '../authservice';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 emailOrUsername='';
  password='';
  message='';

  constructor(private authService: Authservice,private router:Router) { }
  loginUser(){
    this.authService.login(this.emailOrUsername,this.password).subscribe({
      next: (response) => {
        this.message = 'Login successful';
        console.log( response);
        this.router.navigate(['/bookings']);
      },
      error: (error) => {
        console.error( error);
        this.message = 'Login failed';
      }
    });

}
}
