import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class Authservice {
  private url = 'https://localhost:7196/api/Auth';
  constructor(private http: HttpClient) {}
  login(emailOrUsername : string, password: string):Observable<{token: string,role:string}> {
    return this.http.post<{token: string,role:string}>(`${this.url}/login`, { emailOrUsername, password })
    .pipe(tap((response) => {
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('role', response.role);
    }))
  }
  isloggedin():boolean{
    return !!localStorage.getItem('auth_token');
  }
  
}
