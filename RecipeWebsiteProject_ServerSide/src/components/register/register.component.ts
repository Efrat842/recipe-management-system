import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../Services/ServiceUser/user.service';
import { RecipesService } from '../../Services/ServiceRecipe/recipe.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  
  register = {
    NameUser: '',
    PassUser: '',
    PhonUser: '',
    AddressUser: '',
    IsManasser: false,
    FavoriteRecipes: [] as string[]
  };

  newFavoriteId = '';
  allRecipes: any[] = [];

  constructor(
    private userService: UserService,
    private router: Router,
    private RecipesService: RecipesService
  ) { }

  ngOnInit(): void {
    this.FavoriteRecipe();
  }

  addFavorite(recipeId?: string) {
    const idToAdd = (recipeId ?? this.newFavoriteId).trim();
    if (idToAdd && !this.register.FavoriteRecipes.includes(idToAdd)) {
      this.register.FavoriteRecipes.push(idToAdd);
    }
    if (!recipeId) {
      this.newFavoriteId = '';
    }
  }

  FavoriteRecipe() {
    this.RecipesService.getAllRecipe().subscribe({
      next: (recipes) => {
        this.allRecipes = recipes;
      },
      error: (err) => {
        console.error('שגיאה בקבלת מתכונים:', err);
      }
    });
  }

  registerUser() {
    this.userService.registerUser(this.register).subscribe({
      next: (responseUser) => {
        this.userService.setCurrentUser(responseUser);
        alert(`נרשמת בהצלחה שלום: ${responseUser.NameUser}`);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
        alert('שגיאה בהרשמה');
        this.router.navigate(['/register']);
      }
    });
  }
}
