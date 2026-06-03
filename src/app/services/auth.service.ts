import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

export interface Credentials {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);

  isAuthenticated = signal(false);
  currentUser = signal<{ email: string } | null>(null);

  login(credentials: Credentials) {
    // Simulación de login - en producción sería una llamada HTTP
    if (credentials.email && credentials.password) {
      this.isAuthenticated.set(true);
      this.currentUser.set({ email: credentials.email });
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout() {
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}
