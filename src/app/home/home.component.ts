import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html'
})
export class HomeComponent {
  constructor(private authService: AuthService) {}

  login(): void {
    void this.authService.login();
  }
}
