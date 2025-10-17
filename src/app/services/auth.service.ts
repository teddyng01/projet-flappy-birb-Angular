import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { RegisterDTO } from '../models/register.dto';
import { LoginDTO } from '../models/login.dto';

const domain = "https://localhost:7113"; // port de mon API

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(public http: HttpClient) { }

  // Inscription d'un nouvel utilisateur
  async register(dto: RegisterDTO): Promise<void> {
    try {
      await lastValueFrom(
        this.http.post(`${domain}/api/Users/Register`, dto)
      );
    } catch (error) {
      throw error;
    }
  }

  // Connexion d'un utilisateur
  async login(dto: LoginDTO): Promise<string> {
    try {
      const response: any = await lastValueFrom(
        this.http.post(`${domain}/api/Users/Login`, dto)
      );
      // Sauvegarder le token dans sessionStorage
      sessionStorage.setItem("token", response.token);
      return response.token;
    } catch (error) {
      throw error;
    }
  }

  // Déconnexion
  logout(): void {
    sessionStorage.removeItem("token");
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return sessionStorage.getItem("token") != null;
  }
}