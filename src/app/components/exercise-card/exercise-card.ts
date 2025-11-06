import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { exerciceModel } from '../../models/exerciceModel';

@Component({
  selector: 'app-exercise-card',
  imports: [UpperCasePipe],
  templateUrl: './exercise-card.html',
  styleUrl: './exercise-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExerciseCard {
  readonly exerciseInput = input.required<exerciceModel>();
  readonly logSession = output<string>();

  onClickLog() {
    const exercise = this.exerciseInput();
    if (exercise?.id) {
      this.logSession.emit(exercise.id); // sûr, TS satisfait
    } else {
      console.error('❌ exerciseInput.id est undefined');
    }
  }
}
