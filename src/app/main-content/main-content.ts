import { Component, inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-content',
  imports: [],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {
  authService = inject(AuthService);
  private router = inject(Router);

  logoutAndRedirectToMainPage() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

}
