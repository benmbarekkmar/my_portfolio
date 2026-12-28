import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {


  private http = inject(HttpClient);
  getAll() {
    return this.http.get<any[]>('http://localhost:3000/projects');
  }
}
