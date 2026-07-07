import { Routes } from '@angular/router';
import { HomeComponent } from "../components/home/home.component";
import { DetailsComponent } from "../components/details/details.component";
import { RegisterComponent } from "../components/register/register.component";
import { LoginComponent } from "../components/login/login.component";
import { AddRecipeComponent } from "../components/add-recipe/add-recipe.component";
import { Component } from '@angular/core';
import { DelRecipeComponent } from '../components/del-recipe/del-recipe.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'details', component: DetailsComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'add-recipe', component: AddRecipeComponent },
  { path: 'del-recipe', component: DelRecipeComponent },
    { path: '**', component: HomeComponent }

];