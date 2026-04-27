import { Injectable, signal } from '@angular/core';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root',
})
export class PacienteService {
  private _paciente = signal<Paciente[]>([]);

  readonly pacienteLectura = this._paciente.asReadonly();

  agregarPaciente(paciente: Paciente) {
    let nuevoId = this._paciente().length + 1;
    this._paciente.update((arr) => [...arr, { ...paciente, id: nuevoId }]);
  }

  actualizarPaciente(id: number, datos: Partial<Paciente>) {
    this._paciente.update((arr) =>
      arr.map((p) => p.id === id ? { ...p, ...datos } : p)
    );
  }

  eliminarPaciente(id: number) {
    this._paciente.update((arr) => arr.filter((p) => p.id !== id));
  }
}
