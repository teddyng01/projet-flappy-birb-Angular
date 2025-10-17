import { Component } from '@angular/core';
import { RouterModule, RouterOutlet, Router  } from '@angular/router'; // router sera utilisé pour rediriger vers la page de login après la déconnexion
import { MaterialModule } from './material.module';
// sera utilisé dans le template HTML pour vérifier si l'utilisateur est connecté 
// (par exemple afficher/cacher le bouton de déconnexion)
import { AuthService } from './services/auth.service'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MaterialModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  toggleLogout : boolean = true;

  logout(){

    // ██ Supprimer le token juste ici ! ██

    sessionStorage.removeItem("token");

    let darkScreen : HTMLElement | null = document.querySelector("#darkScreen2");
    if(darkScreen == null) return;
    

    let logoutBox : HTMLElement | null = document.querySelector("#logoutBox");
    if(logoutBox == null) return;

    darkScreen.style.visibility = this.toggleLogout ? "visible" : "hidden";

    logoutBox.style.opacity = this.toggleLogout ? "1" : "0";
    logoutBox.style.top = this.toggleLogout ? "50%" : "48%";

    this.toggleLogout = !this.toggleLogout;

    
  }

}
