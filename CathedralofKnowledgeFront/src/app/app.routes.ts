import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { CourseListComponent } from './features/courses/course-list/course-list.component';
import { CreateCourseComponent } from './features/courses/create-course/create-course.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'courses', component: CourseListComponent },
  { path: 'courses/create', component: CreateCourseComponent },
  { path: '**', redirectTo: '' }
];
