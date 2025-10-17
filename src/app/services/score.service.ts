import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { Score } from '../models/score';
import { CreateScoreDTO } from '../models/create-score.dto';

const domain = "https://localhost:7113"; // port de mon API

@Injectable({
  providedIn: 'root'
})
export class ScoreService {

  constructor(public http: HttpClient) { }

  // Créer un nouveau score
  async createScore(dto: CreateScoreDTO): Promise<Score> {
    try {
      const response = await lastValueFrom(
        this.http.post<Score>(`${domain}/api/Scores`, dto)
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Récupérer tous les scores publics
  async getPublicScores(): Promise<Score[]> {
    try {
      const response = await lastValueFrom(
        this.http.get<Score[]>(`${domain}/api/Scores/Public`)
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Récupérer mes scores personnels
  async getMyScores(): Promise<Score[]> {
    try {
      const response = await lastValueFrom(
        this.http.get<Score[]>(`${domain}/api/Scores/Mine`)
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Changer la visibilité d'un score
  async changeScoreVisibility(score: Score): Promise<void> {
    try {
      await lastValueFrom(
        this.http.put(`${domain}/api/Scores/${score.id}`, {
          isPublic: !score.isPublic
        })
      );
    } catch (error) {
      throw error;
    }
  }
}