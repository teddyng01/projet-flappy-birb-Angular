import { Component, OnInit } from '@angular/core';
import { Game } from './gameLogic/game';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { ScoreService } from '../services/score.service';
import { Router } from '@angular/router';
import { CreateScoreDTO } from '../models/create-score.dto';

@Component({
  selector: 'app-play',
  standalone: true,
  imports: [MaterialModule, CommonModule],
  templateUrl: './play.component.html',
  styleUrl: './play.component.css'
})
export class PlayComponent implements OnInit{

  game : Game | null = null;
  scoreSent : boolean = false;

  constructor(public scoreService: ScoreService, public router: Router){}

  ngOnDestroy(): void {
    // Ceci est crotté mais ne le retirez pas sinon le jeu bug.
    location.reload();
  }

  ngOnInit() {
    this.game = new Game();
  }

  replay(){
    if(this.game == null) return;
    this.game.prepareGame();
    this.scoreSent = false;
  }

  async sendScore(){
    if(this.scoreSent) return;

    //this.scoreSent = true;
    
    // ██ Appeler une requête pour envoyer le score du joueur ██
    // Le score est dans sessionStorage.getItem("score")
    // Le temps est dans sessionStorage.getItem("time")
    // La date sera choisie par le serveur
    try {
      // Récupérer le score et le temps du sessionStorage
      const scoreValue = sessionStorage.getItem("score");
      const timeInSeconds = sessionStorage.getItem("time");

      if (!scoreValue || !timeInSeconds) {
        alert("Aucun score à envoyer !");
        return;
      }

      // Demander le pseudo et la visibilité
      const pseudo = prompt("Entrez votre pseudo pour ce score:");
      if (!pseudo) return;

      const isPublic = confirm("Voulez-vous que ce score soit public ?");

      // Créer le DTO
      const dto: CreateScoreDTO = {
        pseudo: pseudo,
        scoreValue: parseInt(scoreValue),
        timeInSeconds: timeInSeconds,  // on envoie un number
        isPublic: isPublic
      };

      // Envoyer le score
      await this.scoreService.createScore(dto);

      alert("Score enregistré avec succès !");
      this.scoreSent = true;

      // Rediriger vers la page des scores
      this.router.navigate(["/scores"]);

    } catch (error) {
      alert("Erreur lors de l'envoi du score. Êtes-vous connecté ?");
      console.error(error);
    }
  }


}
