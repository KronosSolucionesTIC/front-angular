import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { HttpErrorResponse } from '@angular/common/http';

import { LoginRequest, LoginResponse } from '../../core/auth/auth.models';
import { AuthService } from '../../core/auth/auth.service';
import { NotificationService } from '../../shared/notification/notification.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  loading = false;
  error = '';

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  constructor(
    private notificationService: NotificationService
  ) {}

  login(): void {
    if (!this.isFormValid()) return;

    this.startLoading();
    const payload = this.buildLoginPayload();

    this.executeLogin(payload);
  }

  private isFormValid(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    return true;
  }

  private startLoading(): void {
    this.loading = true;
    this.error = '';
  }

  private buildLoginPayload(): LoginRequest {
    return this.form.getRawValue();
  }

  private stopLoading(): void {
    this.loading = false;
  }

  private executeLogin(payload: LoginRequest): void {
    this.authService.login(payload).subscribe({
      next: (response) => this.onLoginSuccess(response),
      error: (err) => this.onLoginError(err)
    });
  }

  private onLoginSuccess(response: LoginResponse): void {
    this.stopLoading();
  }

  private onLoginError(err: HttpErrorResponse): void {
    this.stopLoading();

    const message =
      err?.error?.message ?? 'Usuario o contraseña incorrectos';

    this.notificationService.error(message);
  }

}
