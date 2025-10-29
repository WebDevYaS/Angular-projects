import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProgramList } from './components/program-list/program-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProgramList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('workout-tracker-pro');
}
