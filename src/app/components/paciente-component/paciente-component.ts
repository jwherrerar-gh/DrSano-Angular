import { Component, signal, inject } from '@angular/core';
import { PacienteService } from '../../services/paciente.service';
import { Paciente } from '../../models/paciente';
import { form, required, FormRoot, FormField, max, min, pattern } from '@angular/forms/signals';

@Component({
  selector: 'app-paciente-component',
  imports: [FormRoot, FormField],
  templateUrl: './paciente-component.html',
  styleUrl: './paciente-component.css',
})
export class PacienteComponent {
    private pacienteService = inject(PacienteService);

  listaPacientes = this.pacienteService.pacienteLectura;
  editandoId = signal<number | null>(null);

  pacienteModelo = signal<Paciente>({
    id: 0,
    dni: '',
    nombres: '',
    apellidos: '',
    edad: null,
    telefono: '',
  });

  pacienteFormulario = form(
    this.pacienteModelo,
    (esquema) => {
      required(esquema.dni, { message: 'El DNI es obligatorio' });
      pattern(esquema.dni, /^\d{8}$/, {message: 'El DNI debe tener exactamente 8 dígitos.',});
      required(esquema.nombres, { message: 'Los nombres son obligatorios' });
      required(esquema.apellidos, { message: 'Los apellidos son obligatorios' });
      required(esquema.edad, { message: 'La edad es obligatoria' });
      min(esquema.edad, 0, { message: 'La edad no puede ser negativa.' });
      max(esquema.edad, 100, { message: 'La edad máxima permitida es 100 años.' });
      required(esquema.telefono, { message: 'El teléfono es obligatorio' });
      pattern(esquema.telefono, /^9\d{8}$/, {message: 'El teléfono debe tener 9 dígitos y empezar con 9.' });
    },
    {
      submission: {
        action: async (field) => {
          const paciente: Paciente = {
            id: this.pacienteModelo().id,
            dni: this.pacienteModelo().dni,
            nombres: this.pacienteModelo().nombres,
            apellidos: this.pacienteModelo().apellidos,
            edad: this.pacienteModelo().edad,
            telefono: this.pacienteModelo().telefono,
          };
          if (this.editandoId()) {
            this.pacienteService.actualizarPaciente(this.editandoId()!, paciente);
          } else {
            this.pacienteService.agregarPaciente(paciente);
          }
          this.limpiar();
        }
      }
    }
  );

  cargarParaEditar(paciente: Paciente) {
    this.editandoId.set(paciente.id!);
    this.pacienteModelo.set({
      id: paciente.id,
      dni: paciente.dni,
      nombres: paciente.nombres,
      apellidos: paciente.apellidos,
      edad: paciente.edad,
      telefono: paciente.telefono,
    });
  }

  eliminar(id: number) {
    this.pacienteService.eliminarPaciente(id);
    if (this.editandoId() === id) {
      this.limpiar();
    }
  }

  limpiar() {
    this.pacienteModelo.set({ id: 0, dni: '', nombres: '', apellidos: '', edad: null, telefono: '' });
    this.editandoId.set(null);
  }
}
