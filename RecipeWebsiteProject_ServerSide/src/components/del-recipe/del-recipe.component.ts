import { Component } from '@angular/core';
import { RecipesService } from '../../Services/ServiceRecipe/recipe.service';
import { Router } from '@angular/router';
import { UserService } from '../../Services/ServiceUser/user.service';

@Component({
  selector: 'del-recipe',
  standalone: true,
  imports: [],
  templateUrl: './del-recipe.component.html',
  styleUrl: './del-recipe.component.css'
})
export class DelRecipeComponent {
  recipes: any[] = [];
  currentUser: any;

  constructor(
    private recipesService: RecipesService,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.userService.getCurrentUser();

    this.recipesService.getRecipesByUser().subscribe((userRecipes: any[]) => {
      // אם המשתמש מנהל – נטען גם את כל המתכונים
      if (this.currentUser.IsManasser) {
        this.recipesService.getAllRecipe().subscribe((allRecipes: any[]) => {
          this.recipes = allRecipes;
        });
      } else {
        this.recipes = userRecipes;
      }
    });
  }

  deleteRecipe(recipe: any): void {
    this.recipesService.deleteRecipe(recipe._id).subscribe({
      next: () => {
        console.log('נמחק:', recipe._id);
        this.recipes = this.recipes.filter(r => r._id !== recipe._id);
      },
      error: (err) => {
        console.error('שגיאה במחיקה:', err);
      }
    });
  }

  canDelete(recipe: any): boolean {
    return recipe.userCode === this.currentUser.PassUser || this.currentUser.IsManasser;
  }

  isManagerDeletingOthers(recipe: any): boolean {
    return this.currentUser.IsManasser && recipe.userCode !== this.currentUser.PassUser;
  }
}
