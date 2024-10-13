import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';

  constructor(private authService: AuthService, private router: Router) { }

  onLogin(): void {
    // console.log('test', this.username, this.password)
    if (this.username.trim() === '' || this.password.trim() === '') {
      this.message = 'Username and password are required';
      return;
    } else {
    this.authService.login(this.username, this.password).subscribe(
      (response: any) => {
        if (response.status === 'Login successful') {
          localStorage.setItem('user', this.username);  // Store user info in localStorage or session
          this.router.navigate(['/']);  // Redirect to dashboard or any protected route
        } else {
          this.message = response.status;
        }
      },
      (error) => {
        this.message = 'Login failed';
      }
    );
  }}
}
