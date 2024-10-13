import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  username = '';
  password = '';
  confirmPassword = '';
  message = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSignup(): void {
    if (this.username.trim() === '' || this.password.trim() === '' || this.confirmPassword.trim() === '') {
      this.message = 'Username and passwords are required';
      return;
    } else {
    this.authService.signup(this.username, this.password, this.confirmPassword).subscribe(
      (response: any) => {
        if (response.status === 'Signup successful') {
          this.router.navigate(['/login']);  // Redirect to login on success
        } else {
          this.message = response.status;
        }
      },
      (error) => {
        this.message = 'Signup failed';
      }
    );
  }}
}
