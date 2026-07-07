// user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private currentUserSubject = new BehaviorSubject<any>(null); // המשתמש המחובר
  public currentUser$ = this.currentUserSubject.asObservable(); // Observable לצפייה בו

  constructor(private http: HttpClient) { }

  //שליפת כל המשתמשים
  getAllUser(): Observable<any> {
    return this.http.get('http://localhost:1234/User/getAll');
  }

  //התחברות
  loginUser(LoginUser: any): Observable<any> {
    return this.http.get(`http://localhost:1234/User/GetUserByPassAndName/${LoginUser.NameUser}/${LoginUser.PassUser}`);
  }

  // פונקציה לשמירת המשתמש המחובר
  setCurrentUser(user: any): void {
    this.currentUserSubject.next(user);
  }

  //  פונקציה לשליפת המשתמש הנוכחי
  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }
  // פונקציה להוצאת המשתמש (התנתקות)
  logout(): void {
    this.currentUserSubject.next(null);
  }

  //הרשמות
  registerUser(register: any): Observable<any> {
    return this.http.post(`http://localhost:1234/User/AddUser`, register);
  }
  
  addFavoriteRecipe(userId: string, recipeId: string) {
    return this.http.post<boolean>(
      `http://localhost:1234/User/AddFavoriteRecipe/${userId}/${recipeId}`,
      null // זה הפתרון!
    );
  }

  removeFavoriteRecipe(userId: string, recipeId: string) {
    return this.http.delete<boolean>(`http://localhost:1234/User/RemoveFavoriteRecipe/${userId}/${recipeId}`);
  }
  getFavoriteRecipes(userId: string) {
    return this.http.get<any[]>(`http://localhost:1234/User/GetFavoriteRecipeIds/${userId}`);
  }

}
