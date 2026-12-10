import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-callback',
  standalone: true,
  template: '<p>Login wird verarbeitet...</p>'
})
export class CallbackComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    const success = await this.authService.handleCallback();

    if (success) {
      await this.router.navigate(['/employees']);
    } else {
      await this.router.navigate(['/']);
    }
  }
}
