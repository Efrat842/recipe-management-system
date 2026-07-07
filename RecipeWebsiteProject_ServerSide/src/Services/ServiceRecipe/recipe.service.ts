import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from '../ServiceUser/user.service';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {
  constructor(private http: HttpClient,
    private userService: UserService
  ) { }

  getAllRecipe(): Observable<any> {
    return this.http.get('http://localhost:1234/Recipe/GetAll');
  }

  private selectedRecipe: any = null;

  //שומר את המתכון שנבחר
  setSelectedRecipe(recipe: any) {
    this.selectedRecipe = recipe;
  }

  //מחזיר אותו לכל קומפוננטה אחרת
  getSelectedRecipe(): any {
    return this.selectedRecipe;
  }

  // פונקציה להוספת מתכון
  addRecipe(recipe: any): Observable<any> {
    console.log('userCode:', recipe.userCode);
    return this.http.post(`http://localhost:1234/Recipe/AddRecipe`, recipe);
  }
  //שליפת משתמש לפי הקוד מתכון האוטומטי
  GetRecipeByPass(recipe: any) {
    console.log(recipe);
    return this.http.get(`http://localhost:1234/Recipe/GetRecipeByPass/${recipe._id}`)
  }

  deleteRecipe(recipeId: any) {
    console.log('recipe:', recipeId);
    const currentUser = this.userService.getCurrentUser(); // שליפת המשתמש הנוכחי
    return this.http.delete(`http://localhost:1234/Recipe/deleteRecipe/${recipeId}/${currentUser.PassUser}`);
  }



getRecipesByUser() {
  const currentUser = this.userService.getCurrentUser(); // שליפת המשתמש הנוכחי
  return this.http.get<any[]>( // שימי טיפוס לפי מבנה המתכון שלך
    `http://localhost:1234/Recipe/getRecipesByUser/${currentUser.PassUser}`
  );
}

}



