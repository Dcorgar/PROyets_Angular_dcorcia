import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8081/api/auth';

    constructor(
        private http: HttpClient,
        private router: Router
    ) { }

    login(credentials: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials)
            .pipe(
                tap(response => {
                    if (response.token) {
                        sessionStorage.setItem('token', response.token);
                    }
                })
            );
    }

    logout(): void {
        sessionStorage.removeItem('token');
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return sessionStorage.getItem('token');
    }

    isAuthenticated(): boolean {
        return this.getToken() !== null;
    }
}
