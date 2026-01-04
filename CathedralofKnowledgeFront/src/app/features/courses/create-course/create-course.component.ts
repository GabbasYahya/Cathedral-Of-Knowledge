import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CourseService } from '../../../core/services/course.service';
import { Course } from '../../../core/models/course.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-create-course',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="create-course-container">
      <div class="form-card">
        <h2 class="gothic-subtitle">Inscribe New Knowledge</h2>
        <p class="subtitle">Add a new text to the Scriptorium.</p>

        <form [formGroup]="courseForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="titre">Title of the Text</label>
            <input type="text" id="titre" formControlName="titre" class="form-control" placeholder="e.g. Alchemy 101">
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" formControlName="description" class="form-control" rows="4" placeholder="Describe the contents..."></textarea>
          </div>

          <div class="form-row">
            <div class="form-group half">
              <label for="niveau">Mastery Level</label>
              <select id="niveau" formControlName="niveau" class="form-control">
                <option value="BEGINNER">Novice</option>
                <option value="INTERMEDIATE">Adept</option>
                <option value="ADVANCED">Master</option>
              </select>
            </div>

            <div class="form-group half">
              <label for="dureeHeures">Duration (Hours)</label>
              <input type="number" id="dureeHeures" formControlName="dureeHeures" class="form-control">
            </div>
          </div>

          <div class="form-group">
            <label for="categorie">Category</label>
            <input type="text" id="categorie" formControlName="categorie" class="form-control" placeholder="e.g. Magic, History">
          </div>

          <div *ngIf="error" class="error-message">
            {{ error }}
          </div>

          <div class="actions">
            <button type="button" (click)="cancel()" class="btn-secondary">Discard</button>
            <button type="submit" [disabled]="courseForm.invalid || isLoading" class="btn-primary">
              {{ isLoading ? 'Inscribing...' : 'Inscribe Course' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .create-course-container {
      display: flex;
      justify-content: center;
      padding: 3rem 1rem;
    }

    .form-card {
      background-color: var(--color-surface);
      padding: 2.5rem;
      border: 1px solid var(--color-border);
      width: 100%;
      max-width: 600px;
      box-shadow: 0 15px 30px rgba(0,0,0,0.5);
    }

    .subtitle {
      text-align: center;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-row {
      display: flex;
      gap: 1rem;
    }

    .half {
      flex: 1;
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
    }

    .form-control:focus {
      outline: none;
      border-color: var(--color-gold);
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 2rem;
    }

    .btn-secondary {
      background: transparent;
      border: 1px solid var(--color-text-secondary);
      color: var(--color-text-secondary);
      padding: 0.8rem 1.5rem;
      cursor: pointer;
      font-family: 'Cinzel', serif;
      transition: all 0.3s ease;
    }

    .btn-secondary:hover {
      border-color: var(--color-text-primary);
      color: var(--color-text-primary);
    }

    .error-message {
      color: #cf6679;
      margin-top: 1rem;
      text-align: center;
    }
  `]
})
export class CreateCourseComponent {
  courseForm: FormGroup;
  isLoading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    private router: Router,
    private authService: AuthService
  ) {
    this.courseForm = this.fb.group({
      titre: ['', Validators.required],
      description: ['', Validators.required],
      niveau: ['BEGINNER', Validators.required],
      dureeHeures: [1, [Validators.required, Validators.min(1)]],
      categorie: ['', Validators.required],
      isActive: [true]
    });
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      this.isLoading = true;
      this.error = '';
      
      const user = this.authService.getUserDetails();
      if (!user || !user.email) {
        this.error = 'User identity lost. Please login again.';
        this.isLoading = false;
        return;
      }

      // 1. Check if Professor exists in Cours Service
      this.courseService.getProfessorByEmail(user.email).subscribe({
        next: (profData) => {
          console.log('Professor found:', profData);
          try {
            // Professor exists, use their self link
            if (profData && profData._links && profData._links.self && profData._links.self.href) {
              const profLink = profData._links.self.href;
              this.createCourseWithProfessor(profLink);
            } else {
              console.error('Invalid professor data structure:', profData);
              this.error = 'Failed to retrieve professor details.';
              this.isLoading = false;
            }
          } catch (e) {
            console.error('Error processing professor data:', e);
            this.error = 'An unexpected error occurred.';
            this.isLoading = false;
          }
        },
        error: (err) => {
          console.error('Error finding professor:', err);
          // Professor not found (404), create them
          if (err.status === 404) {
            const newProf = {
              nom: user.username,
              email: user.email,
              specialite: 'General Studies', // Default
              bio: 'A learned scholar of the Cathedral.'
            };
            this.courseService.createProfessor(newProf).subscribe({
              next: (createdProf) => {
                console.log('Professor created:', createdProf);
                if (createdProf && createdProf._links && createdProf._links.self && createdProf._links.self.href) {
                    const profLink = createdProf._links.self.href;
                    this.createCourseWithProfessor(profLink);
                } else {
                    console.error('Invalid created professor data:', createdProf);
                    this.error = 'Failed to create professor record.';
                    this.isLoading = false;
                }
              },
              error: (createErr) => {
                console.error('Error creating professor record:', createErr);
                this.error = 'Failed to register you as a Magister in the archives.';
                this.isLoading = false;
              }
            });
          } else {
            console.error('Error checking professor:', err);
            this.error = 'Failed to verify credentials.';
            this.isLoading = false;
          }
        }
      });
    }
  }

  private createCourseWithProfessor(profLink: string): void {
    const courseData = {
      ...this.courseForm.value,
      professeur: profLink
    };

    this.courseService.createCourse(courseData).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        console.error('Error creating course:', err);
        this.error = 'Failed to inscribe the course.';
        this.isLoading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/courses']);
  }
}
