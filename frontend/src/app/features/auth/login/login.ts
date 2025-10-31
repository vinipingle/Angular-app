// src/app/features/auth/login/login.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

const API_BASE = 'http://localhost:9090/api';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    _id: string;
    name: string;
    email: string;
    role: 'customer' | 'admin';
  };
}

@Component({
  selector: 'bajaj-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  protected loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  protected isSubmitting = false;
  protected authErrorMessage = '';

  private returnUrl =
    this.router.routerState.snapshot.root.queryParams['returnUrl'] || '/home';

  protected onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isSubmitting = true;
    this.authErrorMessage = '';

    const payload = this.loginForm.value as LoginRequest;

    this.http
      .post<LoginResponse>(`${API_BASE}/auth/login`, payload)
      .subscribe({
        next: ({ token, user }) => {
          localStorage.setItem('access_token', token);
          localStorage.setItem('current_user', JSON.stringify(user));
          this.router.navigateByUrl(this.returnUrl);
        },
        error: (err: any) => {
          this.authErrorMessage =
            err?.error?.message || 'Invalid credentials. Please try again.';
          this.isSubmitting = false;
        },
        complete: () => (this.isSubmitting = false),
      });
  }
}