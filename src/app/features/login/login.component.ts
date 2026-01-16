import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

import { LoginRequest } from '../../core/auth/auth.models';
import { AuthService } from '../../core/auth/auth.service';
import { PopupComponent } from '../../shared/popup/popup.component';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatDialogModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  loading = false;
  error = '';

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  constructor(private dialog: MatDialog) {}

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
      next: () => this.onLoginSuccess(),
      error: (err) => this.onLoginError(err)
    });
  }

  private onLoginSuccess(): void {
    this.stopLoading();
    this.redirectDashboard();
  }

  private redirectDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  private onLoginError(err: HttpErrorResponse): void {
    this.stopLoading();

    const message =
      err?.error?.message ?? 'Usuario o contraseña incorrectos';

    this.dialog.open(PopupComponent, {
      width: '400px',
      disableClose: true,
      data: { message }
    });
  }

}
