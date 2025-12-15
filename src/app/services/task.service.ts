import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private apiUrl = 'http://localhost:8081/api/tareas';

    constructor(private http: HttpClient) { }

    getMisTareas(): Observable<Task[]> {
        return this.http.get<Task[]>(`${this.apiUrl}/dashboard/mis-tareas`);
    }
}
