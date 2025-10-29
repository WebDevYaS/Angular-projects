import { Injectable, signal } from '@angular/core';
import { exerciceModel } from '../models/exerciceModel';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private readonly _exerciceList = signal<exerciceModel[]>([
    { id: '1', name: 'Bench Press', targetReps: 8, targetSets: 3, lastWeight: 80, category: 'Upper', isCompleted: false },
    { id: '2', name: 'Squat', targetReps: 10, targetSets: 3, lastWeight: 100, category: 'Lower', isCompleted: false },
    { id: '3', name: 'Deadlift', targetReps: 5, targetSets: 5, lastWeight: 140, category: 'Lower', isCompleted: false }
  ]);

  readonly exercicesList = this._exerciceList.asReadonly();

  constructor() {
    console.log('WorkoutService Initialized');
  }
}
