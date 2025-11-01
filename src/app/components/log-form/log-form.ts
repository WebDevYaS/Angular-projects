import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-log-form',
  imports: [FormsModule],
  templateUrl: './log-form.html',
  styleUrl: './log-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LogForm {
  // 🟢 INPUT : Reçoit l'ID de l'exercice du parent (ProgramList)
  readonly exerciseIdInput = input.required<string>();

  // 🔴 OUTPUT : Émet les données de session (poids et reps) au parent
  readonly sessionLogged = output<{ exerciseId: string; weight: number; reps: number }>();
  // 🔴 OUTPUT : Émet un événement pour annuler/fermer le formulaire
  readonly cancelForm = output<void>();

  // Variables locales pour le formulaire, liées avec [(ngModel)]
  loggedWeight = 0;
  loggedReps = 0;

  // Méthode appelée lors de la soumission du formulaire
  onSubmit() {
    if (this.loggedWeight > 0 && this.loggedReps > 0) {
      this.sessionLogged.emit({
        exerciseId: this.exerciseIdInput(), // Utilise l'ID reçu
        weight: this.loggedWeight,
        reps: this.loggedReps
      });
      // Réinitialiser le formulaire
      this.loggedWeight = 0;
      this.loggedReps = 0;
    }
  }
  // Méthode pour annuler
  onCancel() {
    this.cancelForm.emit();
  }
}
