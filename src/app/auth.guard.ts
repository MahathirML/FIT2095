import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) { }

  canActivate(): boolean {
    const user = localStorage.getItem('user'); // Check if user is in localStorage

    if (user) {
      return true;  // Allow navigation if the user is logged in
    } else {
      this.router.navigate(['/login']);  // Redirect to login if the user is not authenticated
      return false;
    }
  }
}
