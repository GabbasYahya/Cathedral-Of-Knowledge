import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/auth-request.model';
import { CommonModule } from '@angular/common';
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2 class="gothic-subtitle">Initiation</h2>
        <p class="auth-subtitle">Enter your credentials to access the sanctuary.</p>
        
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="username">Identity (Username)</label>
            <input type="text" id="username" formControlName="username" class="form-control" placeholder="Enter your identity">
            <div *ngIf="loginForm.get('username')?.touched && loginForm.get('username')?.invalid" class="error-text">
              Identity is required.
            </div>
          </div>

          <div class="form-group">
            <label for="password">Sigil (Password)</label>
            <input type="password" id="password" formControlName="password" class="form-control" placeholder="Enter your secret sigil">
            <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid" class="error-text">
              Sigil is required.
            </div>
          </div>

          <div *ngIf="errorMessage" class="error-message">
            {{ errorMessage }}
          </div>

          <button type="submit" [disabled]="loginForm.invalid || isLoading" class="btn-primary full-width">
            {{ isLoading ? 'Communing...' : 'Enter Sanctuary' }}
          </button>
        </form>

        <div class="auth-footer">
          <p>Not yet initiated? <a routerLink="/register">Take the Oath</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
    }

    .auth-card {
      background-color: var(--color-surface);
      padding: 3rem;
      border: 1px solid var(--color-border);
      width: 100%;
      max-width: 450px;
      box-shadow: 0 15px 30px rgba(0,0,0,0.5);
    }

    .auth-subtitle {
      text-align: center;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      color: var(--color-gold);
      font-family: 'Cinzel', serif;
      font-size: 0.9rem;
    }

    .form-control {
      width: 100%;
      padding: 0.8rem;
      background-color: var(--color-background);
      border: 1px solid var(--color-border);
      color: var(--color-text-primary);
      font-family: 'Lato', sans-serif;
      transition: border-color 0.3s ease;
    }

    .form-control:focus {
      outline: none;
      border-color: var(--color-gold);
      box-shadow: 0 0 5px rgba(191, 175, 139, 0.3);
    }

    .error-text {
      color: #cf6679;
      font-size: 0.8rem;
      margin-top: 0.3rem;
    }

    .error-message {
      background-color: rgba(207, 102, 121, 0.1);
      border: 1px solid #cf6679;
      color: #cf6679;
      padding: 0.8rem;
      margin-bottom: 1.5rem;
      text-align: center;
    }

    .full-width {
      width: 100%;
      margin-top: 1rem;
    }

    .auth-footer {
      margin-top: 2rem;
      text-align: center;
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }

    .auth-footer a {
      color: var(--color-gold);
      text-decoration: none;
    }

    .auth-footer a:hover {
      text-decoration: underline;
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      
      const { username, password } = this.loginForm.value;
      
      const loginRequest: LoginRequest = { username, password };
      
      this.authService.login(loginRequest)
      .pipe(timeout(5000))
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          this.isLoading = false;
          console.error('Login error:', err);
          if (err.name === 'TimeoutError') {
             this.errorMessage = 'The server is taking too long to respond. Please check if the backend is running.';
          } else if (err.status === 403 || err.status === 401) {
             this.errorMessage = 'Invalid identity or sigil. The sanctuary remains closed to you.';
          } else {
             this.errorMessage = 'Connection failed. The server may be unreachable.';
          }
        }
      });
    }
  }
}
