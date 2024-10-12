import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedInStatus = false;

  constructor(private http: HttpClient, private router: Router) {}

  setLoginStatus(status: boolean) {
    this.loggedInStatus = status;
  }

  isLoggedIn() {
    return this.loggedInStatus;
  }

  login(username: string, password: string) {
    return this.http.post('http://localhost:8080/33348162/Mahathir/api/login', { username, password });
  }

  logout(): void {
    this.http.post('http://localhost:8080/33348162/Mahathir/api/logout', {})
    localStorage.removeItem('user');  // Remove user info from localStorage
  }
  
  signup(username: string, password: string, confirmPassword: string) {
    return this.http.post('http://localhost:8080/33348162/Mahathir/api/signup', { username, password, confirmPassword });
  }
}
