import { inject, Injectable, signal } from '@angular/core';
import { exerciceModel } from '../models/exerciceModel';
import { HttpClient } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  /**private readonly _exerciceList = signal<exerciceModel[]>([
    { id: '1', name: 'Bench Press', targetReps: 8, targetSets: 3, lastWeight: 80, lastReps: 8, category: 'Upper', isCompleted: false },
    { id: '2', name: 'Squat', targetReps: 10, targetSets: 3, lastWeight: 100, lastReps: 8, category: 'Lower', isCompleted: false },
    { id: '3', name: 'Deadlift', targetReps: 5, targetSets: 5, lastWeight: 140, lastReps: 8, category: 'Lower', isCompleted: false }
  ]);**/

  private readonly http = inject(HttpClient);
  private apiUrl = 'https://68f9e9eeef8b2e621e7e00f1.mockapi.io';
  private readonly _exerciceList = signal<exerciceModel[]>([]);
  readonly exercicesList = this._exerciceList.asReadonly();

  constructor() {
    this.init();
  }
  private init(): void {
    this.http
      .get<exerciceModel[]>(`${this.apiUrl}/exercicesList`)
      .pipe(
        tap({
          error: () => console.log('Problème réseau ou côté serveur', 'warning')
        }),

        catchError(() => {
          console.log('Erreur lors du chargement des exercices depuis MockAPI.io:');
          return of([]);
        })
      )
      .subscribe(t => {
        this._exerciceList.set(t);
      });
  }
  // méthode pour enregistrer une session
  logSessionData(exerciseId: string, loggedWeight: number, loggedReps: number) {
    console.log(`[Service] Logging data for exercise ${exerciseId}: ${loggedWeight}kg`);
    this._exerciceList.update(currentList => {
      // .map() crée un nouveau tableau (important pour la détection de changement)
      return currentList.map(exercise => {
        // Si l'ID correspond, retourner un NOUVEL objet avec les valeurs mises à jour
        if (exercise.id === exerciseId) {
          return {
            ...exercise, // Copie les propriétés existantes
            lastWeight: loggedWeight,
            lastReps: loggedReps, // Met à jour le dernier poids
            isCompleted: true // Marque l'exercice comme terminé pour aujourd'hui
          };
        }
        // Sinon, retourner l'objet exercice inchangé
        return exercise;
      });
    });

    console.log('[Service] exercisesList signal updated:', this._exerciceList());
  }
  //méthode pour créer un nouvel exercice dans l'api
  addExercice(newExercice: exerciceModel) {
    return this.http.post<exerciceModel>(`${this.apiUrl}/exercicesList`, newExercice);
  }
}
