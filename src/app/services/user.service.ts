import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, RegisterRequest } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = 'http://localhost:8081/api';

    constructor(private http: HttpClient) { }

    getUsuarios(searchTerm?: string): Observable<User[]> {
        let params = new HttpParams();
        if (searchTerm) {
            params = params.set('search', searchTerm);
        }
        return this.http.get<User[]>(`${this.apiUrl}/usuarios`, { params });
    }

    updateUsuario(id: number, data: Partial<User>): Observable<User> {
        return this.http.put<User>(`${this.apiUrl}/usuarios/${id}`, data);
    }

    deleteUsuario(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/usuarios/${id}`);
    }

    register(data: RegisterRequest): Observable<any> {
        return this.http.post(`${this.apiUrl}/auth/register`, data);
    }
}
