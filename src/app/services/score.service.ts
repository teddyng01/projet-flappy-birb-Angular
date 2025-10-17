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

  // POST /api/Scores/PostScore - Créer un nouveau score
  async createScore(dto: CreateScoreDTO): Promise<Score> {
    try {
      const response = await lastValueFrom(
        this.http.post<Score>(`${domain}/api/Scores/PostScore`, dto)
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // GET /api/Scores/GetPublicScores - Récupérer tous les scores publics
  async getPublicScores(): Promise<Score[]> {
    try {
      const response = await lastValueFrom(
        this.http.get<Score[]>(`${domain}/api/Scores/GetPublicScores`)
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // GET /api/Scores/GetMyScores - Récupérer mes scores personnels  (nécessite Authorization: Bearer <token>)
  async getMyScores(): Promise<Score[]> {
    try {
      const response = await lastValueFrom(
        this.http.get<Score[]>(`${domain}/api/Scores/GetMyScores`)
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // PUT /api/Scores/ChangeScoreVisibility/{id} - Changer la visibilité d'un score (nécessite JWT, pas de body)
  async changeScoreVisibility(score: Score): Promise<void> {
    try {
      await lastValueFrom(
        this.http.put(`${domain}/api/Scores/ChangeScoreVisibility/${score.id}`, {
          isPublic: !score.isPublic
        })
      );
    } catch (error) {
      throw error;
    }
  }
}