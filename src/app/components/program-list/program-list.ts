import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ExerciseCard } from '../exercise-card/exercise-card';
import { WorkoutService } from '../../services/workout-service';
import { LogForm } from '../log-form/log-form';
import { FormsModule } from '@angular/forms'; // 👈 à ajouter
import { exerciceModel } from '../../models/exerciceModel';

@Component({
  selector: 'app-program-list',
  imports: [ExerciseCard, LogForm, FormsModule],
  templateUrl: './program-list.html',
  styleUrl: './program-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgramList {
  private readonly workoutService = inject(WorkoutService);
  readonly exercisesList = this.workoutService.exercicesList;

  newExercice: exerciceModel = {
    id: '',
    name: '',
    targetReps: 0,
    targetSets: 0,
    lastWeight: 0,
    lastReps: 0,
    category: 'Upper',
    isCompleted: false
  };

  onAddExercise() {
    // Vérifie que le nom est renseigné
    if (!this.newExercice.name.trim()) {
      console.warn('⚠️ Le nom de l’exercice est requis');
      return;
    }

    this.workoutService.addExercice(this.newExercice).subscribe({
      next: created => {
        console.log('✅ Exercice ajouté :', created);
        // Réinitialiser le formulaire après ajout
        this.newExercice = {
          id: '',
          name: '',
          targetReps: 0,
          targetSets: 0,
          lastWeight: 0,
          lastReps: 0,
          category: 'Upper',
          isCompleted: false
        };
      },
      error: err => console.error('❌ Erreur API :', err)
    });
  }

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
