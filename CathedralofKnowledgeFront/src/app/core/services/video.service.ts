import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Video {
  videoId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class VideoService {
  private apiUrl = 'http://localhost:8080/api/videos';

  constructor(private http: HttpClient) {}

  searchVideos(query: string): Observable<Video[]> {
    const params = new HttpParams().set('query', query);
    return this.http.get<Video[]>(`${this.apiUrl}/search`, { params });
  }
}
