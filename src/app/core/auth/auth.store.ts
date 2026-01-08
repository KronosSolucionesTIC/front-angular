import { inject, signal } from '@angular/core';
import { AuthService } from './auth.service';
import { LoginRequest } from './auth.models';

export class AuthStore {
  private authService = inject(AuthService);

  loading = signal(false);
  user = signal<any | null>(null);
  error = signal<string | null>(null);

  login(payload: LoginRequest) {
    this.loading.set(true);
    this.error.set(null);

    this.authService.login(payload).subscribe({
      next: (res) => {
        if (res.success) {
          this.user.set(res.data);
        } else {
          this.error.set(res.message);
        }
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error de conexión');
        this.loading.set(false);
      }
    });
  }
}
