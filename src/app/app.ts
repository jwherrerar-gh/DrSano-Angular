import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PacienteComponent } from './components/paciente-component/paciente-component';

@Component({
  selector: 'app-root',
  imports: [PacienteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('drsano');
}
