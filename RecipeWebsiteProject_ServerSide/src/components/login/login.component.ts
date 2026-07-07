import { Component } from '@angular/core';
import { UserService } from '../../Services/ServiceUser/user.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  LoginUser = {
    NameUser: '',
    PassUser: ''
  };
  globalValue: string = '';

  constructor(private userService: UserService, private router: Router) { }

  saveLoginUser() {
    this.userService.loginUser(this.LoginUser).subscribe({
      next: (responseUser) => {
        this.userService.setCurrentUser(responseUser); // שומר את המשתמש המחובר
        alert(`התחברת בהצלחה שלום: ${responseUser.NameUser}`);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
        alert('אתה לא רשום במערכת, אנו מעבירים אותך לעמוד ההרשמה');
        this.router.navigate(['/register']);
      }
    });
  }

}



