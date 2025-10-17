import { Component } from '@angular/core';
import { Score } from '../models/score';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { Round00Pipe } from '../pipes/round-00.pipe';
import { ScoreService } from '../services/score.service';

@Component({
  selector: 'app-score',
  standalone: true,
  imports: [MaterialModule, CommonModule, Round00Pipe],
  templateUrl: './score.component.html',
  styleUrl: './score.component.css'
})
export class ScoreComponent {

  myScores : Score[] = [];
  publicScores : Score[] = [];
  userIsConnected : boolean = false;

  constructor(public scoreService: ScoreService) { }

  async ngOnInit() {
    // Vérifier si l'utilisateur est connecté
    this.userIsConnected = sessionStorage.getItem("token") != null;

    // Charger les scores
    await this.loadScores();

  }

  async loadScores() {
    try {
      // Charger les scores publics
      this.publicScores = await this.scoreService.getPublicScores();

      // Si connecté, charger aussi mes scores
      if (this.userIsConnected) {
        this.myScores = await this.scoreService.getMyScores();
      }
    } catch (error) {
      console.error("Erreur lors du chargement des scores:", error);
    }
  }

  async changeScoreVisibility(score : Score){
    try {
      // Appeler le service pour changer la visibilité
      await this.scoreService.changeScoreVisibility(score);

      // Inverser localement pour l'affichage immédiat
      score.isPublic = !score.isPublic;

      // Recharger les scores pour avoir les données à jour
      await this.loadScores();

    } catch (error) {
      alert("Erreur lors du changement de visibilité du score.");
      console.error(error);
    }

  }

}
