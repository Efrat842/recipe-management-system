import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../../Services/ServiceRecipe/recipe.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {
  recipe: any; // משתנה אחד של מתכון שנבחר

  constructor(private recipeService: RecipesService) {}

  ngOnInit(): void {
    this.recipe = this.recipeService.getSelectedRecipe();
    console.log('המתכון שהועבר:', this.recipe);
  }
}
