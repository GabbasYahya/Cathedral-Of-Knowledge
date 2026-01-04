import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CourseService } from '../../../core/services/course.service';
import { AuthService } from '../../../core/services/auth.service';
import { VideoService, Video } from '../../../core/services/video.service';
import { Course } from '../../../core/models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="courses-container">
      <div class="header-section">
        <h2 class="gothic-subtitle">The Scriptorium</h2>
        <p class="subtitle">Browse the sacred texts and teachings.</p>
        
        <button *ngIf="canCreateCourse()" (click)="navigateToCreate()" class="btn-primary create-btn">
          Inscribe New Text
        </button>
      </div>

      <div *ngIf="isLoading" class="loading-spinner">
        <p>Unrolling scrolls...</p>
      </div>

      <div *ngIf="error" class="error-message">
        {{ error }}
      </div>

      <div *ngIf="!isLoading && !error" class="courses-grid">
        <div *ngFor="let course of courses" class="course-card">
          <div class="card-header">
            <h3>{{ course.titre }}</h3>
            <span class="badge">{{ course.niveau }}</span>
          </div>
          <div class="card-body">
            <p>{{ course.description }}</p>
            <div class="course-meta">
              <span><i class="icon-clock"></i> {{ course.dureeHeures }} hours</span>
              <span><i class="icon-user"></i> Magister: {{ course.professeur?.nom || 'Unknown' }}</span>
            </div>
          </div>
          <div class="card-footer">
            <button class="btn-secondary full-width">Study Text</button>
            <button (click)="toggleVideos(course)" class="btn-secondary full-width" style="margin-top: 0.5rem;">
              {{ selectedCourseId === course.id ? 'Hide Scrolls' : 'View Related Scrolls' }}
            </button>
          </div>

          <div *ngIf="selectedCourseId === course.id" class="video-section">
            <div *ngIf="isLoadingVideos" class="loading-spinner-small">Searching archives...</div>
            <div *ngIf="!isLoadingVideos && relatedVideos.length > 0" class="videos-list">
              <div *ngFor="let video of relatedVideos" class="video-item">
                <a [href]="'https://www.youtube.com/watch?v=' + video.videoId" target="_blank" class="video-link">
                  <img [src]="video.thumbnailUrl" [alt]="video.title" class="video-thumb">
                  <div class="video-info">
                    <h4>{{ video.title }}</h4>
                  </div>
                </a>
              </div>
            </div>
             <div *ngIf="!isLoadingVideos && relatedVideos.length === 0" class="empty-videos">
                No related scrolls found.
             </div>
          </div>
        </div>
      </div>

      <div *ngIf="!isLoading && !error && courses.length === 0" class="empty-state">
        <p>The scriptorium is currently empty. Return later, seeker.</p>
      </div>
    </div>
  `,
  styles: [`
    .courses-container {
      padding: 2rem;
    }

    .header-section {
      text-align: center;
      margin-bottom: 3rem;
    }

    .create-btn {
      margin-top: 1.5rem;
    }

    .subtitle {
      color: var(--color-text-secondary);
    }

    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
      align-items: start;
    }

    .course-card {
      background-color: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: 4px;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .course-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 4px;
      background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .course-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 20px 40px rgba(0,0,0,0.6);
      border-color: var(--color-gold);
    }

    .course-card:hover::before {
      opacity: 1;
    }

    .card-header {
      padding: 1.5rem;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      background: linear-gradient(to bottom, rgba(191, 175, 139, 0.05), transparent);
    }

    .card-header h3 {
      margin: 0;
      font-family: 'Cinzel', serif;
      color: var(--color-gold);
      font-size: 1.3rem;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }

    .badge {
      background-color: rgba(0, 0, 0, 0.4);
      color: var(--color-gold);
      padding: 0.3rem 0.6rem;
      border-radius: 2px;
      font-size: 0.7rem;
      border: 1px solid var(--color-gold-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      box-shadow: 0 0 10px rgba(191, 175, 139, 0.1);
    }

    .card-body {
      padding: 1.5rem;
      flex-grow: 1;
      background-image: url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23bfaf8b' fill-opacity='0.03' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E");
    }

    .course-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.85rem;
      color: var(--color-text-muted);
      border-top: 1px solid rgba(191, 175, 139, 0.1);
      padding-top: 1rem;
      margin-top: auto;
    }

    .course-meta span {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .card-footer {
      padding: 1.5rem;
      background-color: rgba(0,0,0,0.3);
      border-top: 1px solid var(--color-border);
    }

    .btn-secondary {
      background: transparent;
      border: 1px solid var(--color-gold-muted);
      color: var(--color-gold);
      font-family: 'Cinzel', serif;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .btn-secondary:hover {
      background: rgba(191, 175, 139, 0.1);
      border-color: var(--color-gold);
      box-shadow: 0 0 15px rgba(191, 175, 139, 0.2);
    }

    .loading-spinner {
      text-align: center;
      padding: 4rem;
      color: var(--color-gold);
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid rgba(191, 175, 139, 0.3);
      border-radius: 50%;
      border-top-color: var(--color-gold);
      animation: spin 1s ease-in-out infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error-message {
      text-align: center;
      color: #cf6679;
      padding: 2rem;
      background-color: rgba(207, 102, 121, 0.1);
      border: 1px solid #cf6679;
      border-radius: 4px;
    }

    .empty-state {
      text-align: center;
      padding: 4rem;
      color: var(--color-text-muted);
      font-style: italic;
    }

    .video-section {
      padding: 1rem;
      background: rgba(0, 0, 0, 0.2);
      border-top: 1px solid var(--color-border);
      animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .videos-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .video-item {
      transition: transform 0.2s;
    }

    .video-item:hover {
      transform: translateX(5px);
    }

    .video-link {
      display: flex;
      gap: 1rem;
      text-decoration: none;
      color: var(--color-text);
      align-items: center;
    }

    .video-thumb {
      width: 120px;
      height: 90px;
      object-fit: cover;
      border-radius: 4px;
      border: 1px solid var(--color-border);
    }

    .video-info h4 {
      margin: 0;
      font-size: 0.9rem;
      color: var(--color-gold);
      line-height: 1.4;
    }

    .loading-spinner-small {
      text-align: center;
      padding: 1rem;
      font-style: italic;
      color: var(--color-text-muted);
    }

    .empty-videos {
      text-align: center;
      padding: 1rem;
      font-style: italic;
      color: var(--color-text-muted);
    }
  `]
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  isLoading = true;
  error = '';
  
  selectedCourseId: number | null = null;
  relatedVideos: Video[] = [];
  isLoadingVideos = false;

  constructor(
    private courseService: CourseService,
    private authService: AuthService,
    private videoService: VideoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  toggleVideos(course: Course): void {
    if (this.selectedCourseId === course.id) {
      this.selectedCourseId = null;
      this.relatedVideos = [];
    } else {
      this.selectedCourseId = course.id;
      // Use keywords for better search results if available, otherwise use title
      const searchQuery = course.keywords || course.titre;
      this.loadVideos(searchQuery);
    }
  }

  loadVideos(query: string): void {
    this.isLoadingVideos = true;
    this.videoService.searchVideos(query).subscribe({
      next: (videos) => {
        this.relatedVideos = videos;
        this.isLoadingVideos = false;
      },
      error: (err) => {
        console.error('Error loading videos:', err);
        this.isLoadingVideos = false;
      }
    });
  }

  canCreateCourse(): boolean {
    const role = this.authService.getUserRole();
    return role === 'PROFESSOR' || role === 'ADMIN';
  }

  navigateToCreate(): void {
    this.router.navigate(['/courses/create']);
  }

  loadCourses(): void {
    console.log('Loading courses...');
    this.courseService.getAllCourses().subscribe({
      next: (data) => {
        console.log('Courses loaded:', data);
        this.courses = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading courses:', err);
        this.error = 'The archives are currently inaccessible. Please try again later.';
        this.isLoading = false;
      }
    });
  }
}
