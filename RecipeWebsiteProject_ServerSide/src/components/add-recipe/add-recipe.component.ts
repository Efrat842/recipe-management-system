import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RecipesService } from '../../Services/ServiceRecipe/recipe.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../Services/ServiceUser/user.service';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-add-recipe',
  templateUrl: './add-recipe.component.html'
})
export class AddRecipeComponent {
  newRecipe = {
    RecipeName: '',
    Level: '',
    Time: '',
    Type: '',
    Img: '',
    userCode: '',
    componentArray: [] as { component: string; amount: string }[]
  };

  newComponent = { component: '', amount: '' };

  constructor(private recipeService: RecipesService, private router: Router,
    private userService: UserService
  ) { }

  addComponent() {
    if (this.newComponent.component && this.newComponent.amount) {
      this.newRecipe.componentArray.push({ ...this.newComponent });
      this.newComponent = { component: '', amount: '' };
    }
  }

  saveRecipe() {
    this.newRecipe.userCode = this.userService.getCurrentUser().PassUser
    console.log( this.newRecipe.userCode);
    
    this.recipeService.addRecipe(this.newRecipe).subscribe({
      next: () => {
        alert('המתכון נוסף בהצלחה!');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
        alert('שגיאה בהוספת מתכון');
      }
    });
  }
}
