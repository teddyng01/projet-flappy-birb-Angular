import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MaterialModule } from '../material.module';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { LoginDTO } from '../models/login.dto';
import { RegisterDTO } from '../models/register.dto';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MaterialModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  hide = true;

  registerUsername : string = "";
  registerEmail : string = "";
  registerPassword : string = "";
  registerPasswordConfirm : string = "";

  loginUsername : string = "";
  loginPassword : string = "";

  constructor(public route : Router, public authService: AuthService) { }

  ngOnInit() {
  }

  async login(){
    try {
      // Créer le DTO
      const dto: LoginDTO = {
        username: this.loginUsername,
        password: this.loginPassword
      };

      // Appeler le service
      await this.authService.login(dto);

      // Redirection si la connexion a réussi
      this.route.navigate(["/play"]);
    } catch (error) {
      alert("Erreur lors de la connexion. Vérifiez vos identifiants.");
      console.error(error);
    }
  }

  async register() {
    try {
      // Vérifier que les mots de passe correspondent
      if (this.registerPassword !== this.registerPasswordConfirm) {
        alert("Les mots de passe ne correspondent pas !");
        return;
      }

      // Créer le DTO
      const dto: RegisterDTO = {
        username: this.registerUsername,
        email: this.registerEmail,
        password: this.registerPassword,
        passwordConfirm: this.registerPasswordConfirm
      };

      // Appeler le service
      await this.authService.register(dto);

      // Message de succès et redirection vers connexion
      alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");

      // Réinitialiser les champs
      this.registerUsername = "";
      this.registerEmail = "";
      this.registerPassword = "";
      this.registerPasswordConfirm = "";

    } catch (error) {
      alert("Erreur lors de l'inscription. Le nom d'utilisateur ou l'email existe peut-être déjà.");
      console.error(error);
    }
  }
  
}
