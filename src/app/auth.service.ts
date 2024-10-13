import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { API_URL } from '../../models/constants';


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
    return this.http.post(API_URL + '/login', { username, password });
  }

  logout(): void {
    this.http.post(API_URL + '/logout', {})
    localStorage.removeItem('user');  // Remove user info from localStorage
  }
  
  signup(username: string, password: string, confirmPassword: string) {
    return this.http.post(API_URL + '/signup', { username, password, confirmPassword });
  }
}
