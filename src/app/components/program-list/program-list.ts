import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ExerciseCard } from '../exercise-card/exercise-card';
import { WorkoutService } from '../../services/workout-service';

@Component({
  selector: 'app-program-list',
  imports: [ExerciseCard],
  templateUrl: './program-list.html',
  styleUrl: './program-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgramList {
  private readonly workoutService = inject(WorkoutService);
  readonly exercisesList = this.workoutService.exercicesList;
  onExerciseLogged(exerciseId: string) {
    console.log(`[Parent] Événement reçu : Log de session pour l'exercice ID: ${exerciseId}`);
  }
}
