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
    // Vérifie si l'input est bien défini avant d'émettre
    if (this.exerciseInput()) {
      // Émet l'ID au parent pour l'informer du clic
      // Utilise ! pour indiquer à TypeScript que exerciseInput() n'est pas undefined ici
      this.logSession.emit(this.exerciseInput()!.id);
    } else {
      console.error('exerciseInput is undefined');
    }
  }
}
