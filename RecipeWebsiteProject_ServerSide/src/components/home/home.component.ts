import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../../Services/ServiceRecipe/recipe.service';
import { Router } from '@angular/router';
import { UserService } from '../../Services/ServiceUser/user.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
    recipes: any[] = [];
    favoriteRecipeIds: Set<string> = new Set(); // ✅ לזיהוי מתכונים אהובים

    constructor(
        private recipesService: RecipesService,
        private router: Router,
        private userService: UserService
    ) { }

    ngOnInit(): void {
        const user = this.userService.getCurrentUser();

        if (user) {
            // ✅ קח את המתכונים האהובים במקביל להבאת המתכונים
            this.userService.getFavoriteRecipes(user.PassUser).subscribe({
                next: favs => {
                    this.favoriteRecipeIds = new Set(
                        favs.map((f: any) => f._id ?? f) // אם זה מחרוזות ולא אובייקטים
                    );

                    this.markFavorites(); // נקרא לאחר קבלת המתכונים
                },
                error: err => {
                    console.error('שגיאה בקבלת מתכונים אהובים:', err);
                }
            });
        }

        this.recipesService.getAllRecipe().subscribe({
            next: (data: any[]) => {
                this.recipes = data;
                console.log('מתכונים מהשרת:', data);
                this.markFavorites(); // נקרא גם כאן למקרה שקיבלנו קודם את האהובים
            },
            error: err => {
                console.error('שגיאה בקבלת כל המתכונים:', err);
            }
        });
    }

    private markFavorites(): void {
        if (this.recipes.length && this.favoriteRecipeIds.size) {
            this.recipes.forEach(recipe => {
                recipe.isFavorite = this.favoriteRecipeIds.has(recipe._id);
            });
        }
    }

    moreDetails(recipe: any) {
        this.recipesService.setSelectedRecipe(recipe);
        this.router.navigate(['/details']);
    }

    toggleFavorite(recipe: any) {
        const userId = this.userService.getCurrentUser()?.PassUser;

        if (!userId) {
            alert("עליך להתחבר כדי להוסיף למועדפים");
            this.router.navigate(['/login']);
            return;
        }

        if (!recipe.isFavorite) {
            this.userService.addFavoriteRecipe(userId, recipe._id).subscribe({
                next: () => {
                    recipe.isFavorite = true;
                    this.favoriteRecipeIds.add(recipe._id);
                },
                error: () => {
                    alert("אירעה שגיאה בהוספת המתכון למועדפים");
                }
            });
        } else {
            this.userService.removeFavoriteRecipe(userId, recipe._id).subscribe({
                next: () => {
                    recipe.isFavorite = false;
                    this.favoriteRecipeIds.delete(recipe._id);
                },
                error: () => {
                    alert("אירעה שגיאה בהסרת המתכון מהמועדפים");
                }
            });
        }
    }
}
