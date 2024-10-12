import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';  // Import RouterModule
import { AuthService } from '../../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],  // Add RouterModule to imports
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']  // Corrected styleUrls
})
export class HeaderComponent {
  constructor(private authService: AuthService, private router: Router) { }

  // Check if the user is logged in
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn() === false;  // This should return true if the user is logged in
  }

  // Logout method
  logout(): void {
    this.authService.logout();  // Call the logout method in AuthService
    this.router.navigate(['/login']);  // Navigate to the login page after logout
  }
}
