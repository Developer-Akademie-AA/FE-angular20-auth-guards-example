import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn = false;

  login(): void {
    this.isLoggedIn = true;
    console.log('Logged in', this.isLoggedIn);
  }

  logout(): void {
    this.isLoggedIn = false;
    console.log('Logged in', this.isLoggedIn);
  }
}
