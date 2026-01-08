import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, LoginResponse } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private api = 'http://localhost:5260/api/auth';

  login(payload: LoginRequest) {
    return this.http.post<LoginResponse>(
      `${this.api}/login`,
      payload
    );
  }
}
