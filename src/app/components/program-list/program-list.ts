import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ExerciseCard } from '../exercise-card/exercise-card';
import { WorkoutService } from '../../services/workout-service';
import { LogForm } from '../log-form/log-form';

@Component({
  selector: 'app-program-list',
  imports: [ExerciseCard, LogForm],
  templateUrl: './program-list.html',
  styleUrl: './program-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgramList {
  private readonly workoutService = inject(WorkoutService);
  readonly exercisesList = this.workoutService.exercicesList;
  // ✅ 3. Signal pour GÉRER L'AFFICHAGE DU FORMULAIRE
  // Il stocke l'ID de l'exercice à modifier, ou null si aucun formulaire ne doit être affiché
  readonly selectedExerciseId = signal<string | null>(null);
  // ✅ 4. MÉTHODE MISE À JOUR (appelée par ExerciseCard)
  // Affiche le formulaire en définissant l'ID de l'exercice sélectionné
  onExerciseLogged(exerciseId: string) {
    console.log(`[Parent] Affichage du formulaire pour l'exercice ID: ${exerciseId}`);
    this.selectedExerciseId.set(exerciseId); // Met à jour le signal
  }
  // ✅ CORRECTION 2 : Appeler le service lors de la soumission
  onSessionSubmitted(data: { exerciseId: string; weight: number; reps: number }) {
    console.log(`[Parent] Données reçues du formulaire:`, data);
    // APPEL AU SERVICE pour mettre à jour l'état centralisé
    this.workoutService.logSessionData(data.exerciseId, data.weight, data.reps);
    // Cache le formulaire
    this.selectedExerciseId.set(null);
  }
  // ✅ 6. NOUVELLE MÉTHODE (appelée par LogForm)
  // Gère l'annulation
  onCancelForm() {
    console.log('[Parent] Annulation du formulaire');
    this.selectedExerciseId.set(null); // Cache le formulaire
  }
}
