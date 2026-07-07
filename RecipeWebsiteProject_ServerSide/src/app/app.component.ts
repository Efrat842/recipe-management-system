import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "../components/navbar/navbar.component";
import { UserService } from '../Services/ServiceUser/user.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  // styleUrl: './app.Component.app'
})
export class AppComponent {
  title = 'myp';
  constructor(private userService: UserService) {
    // this.userService.clearUser(); // מחיקה מיידית בכל טעינה
  }
}
