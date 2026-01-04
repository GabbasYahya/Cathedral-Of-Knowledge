import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { RegisterRequest } from '../../../core/models/auth-request.model';
import { CommonModule } from '@angular/common';
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2 class="gothic-subtitle">Take the Oath</h2>
        <p class="auth-subtitle">Join the order and begin your journey.</p>
        
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="username">Chosen Identity (Username)</label>
            <input type="text" id="username" formControlName="username" class="form-control" placeholder="Choose your identity">
            <div *ngIf="registerForm.get('username')?.touched && registerForm.get('username')?.invalid" class="error-text">
              Identity is required.
            </div>
          </div>

          <div class="form-group">
            <label for="email">Missive Address (Email)</label>
            <input type="email" id="email" formControlName="email" class="form-control" placeholder="Where shall we send missives?">
            <div *ngIf="registerForm.get('email')?.touched && registerForm.get('email')?.invalid" class="error-text">
              Valid address is required.
            </div>
          </div>

          <div class="form-group">
            <label for="password">Secret Sigil (Password)</label>
            <input type="password" id="password" formControlName="password" class="form-control" placeholder="Create a secret sigil">
            <div *ngIf="registerForm.get('password')?.touched && registerForm.get('password')?.invalid" class="error-text">
              Sigil is required (min 6 characters).
            </div>
          </div>

          <div class="form-group">
            <label for="role">Path (Role)</label>
            <select id="role" formControlName="role" class="form-control">
              <option value="STUDENT">Acolyte (Student)</option>
              <option value="PROFESSOR">Magister (Instructor)</option>
              <option value="ADMIN">Archivist (Admin)</option>
            </select>
          </div>

          <div *ngIf="errorMessage" class="error-message">
            {{ errorMessage }}
          </div>

          <button type="submit" [disabled]="registerForm.invalid || isLoading" class="btn-primary full-width">
            {{ isLoading ? 'Inscribing...' : 'Seal the Oath' }}
          </button>
        </form>

        <div class="auth-footer">
          <p>Already initiated? <a routerLink="/login">Enter Sanctuary</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 70vh;
      padding: 2rem 0;
    }

    .auth-card {
      background-color: var(--color-surface);
      padding: 3rem;
      border: 1px solid var(--color-border);
      width: 100%;
      max-width: 500px;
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

    select.form-control {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23BFAF8B%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 0.7rem top 50%;
      background-size: 0.65rem auto;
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
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['STUDENT', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      console.log('Submitting registration request...');
      
      const request: RegisterRequest = this.registerForm.value;
      
      this.authService.register(request)
      .pipe(timeout(5000))
      .subscribe({
        next: (response) => {
          console.log('Registration successful', response);
          this.isLoading = false;
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          console.error('Register error:', err);
          this.isLoading = false;
          if (err.name === 'TimeoutError') {
             this.errorMessage = 'The server is taking too long to respond. Please check if the backend is running.';
          } else if (err.error && err.error.message) {
             this.errorMessage = err.error.message;
          } else if (typeof err.error === 'string') {
             this.errorMessage = err.error;
          } else {
             this.errorMessage = 'The oath could not be sealed. Server may be unreachable or CORS blocked.';
          }
        }
      });
    } else {
      console.log('Form is invalid', this.registerForm.errors);
    }
  }
}
