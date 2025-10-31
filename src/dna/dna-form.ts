import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DnaApi } from '../dna/dna-api';
//dna-form.component
@Component({
  selector: 'app-dna-form',
  standalone: false,
  templateUrl: './dna-form.html',
  styleUrl: './dna-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DnaForm {
// Propiedades para la entrada y el estado
  dnaInput: string = ''; // Enlace al textarea
  resultMessage: string = '';
  mutationStatus: 'mutant' | 'human' | 'error' | null = null;
  loading: boolean = false;

  constructor(private dnaApi: DnaApi) { }

  /**
   * Procesa la entrada del usuario y llama al API.
   */
  onSubmit(): void {
    if (!this.dnaInput) {
      this.setResult('Por favor, ingresa una secuencia de ADN.', 'error');
      return;
    }

    // 1. Convertir el texto a un array de strings (como lo espera el backend)
    // El backend espera ["ATGCGA", "CAGTGC", ...]
    const dnaArray = this.dnaInput
      .toUpperCase() // Usamos mayúsculas para cumplir con la validación estricta
      .split('\n') // Dividir por salto de línea
      .map(row => row.trim()) // Eliminar espacios en los extremos
      .filter(row => row.length > 0); // Eliminar filas vacías

    this.loading = true;
    this.resultMessage = '';
    this.mutationStatus = null;

    // 2. Enviar la solicitud POST al endpoint /mutation
    this.dnaApi.hasMutation(dnaArray).subscribe({
      next: (response: any) => {
        // Respuesta HTTP 200 OK
        if (response.status === 200) {
          this.setResult('¡Mutación detectada! Es un mutante.', 'mutant');
        } else {
          // Si el status no es 200, podría ser un 403 Forbidden
          this.setResult('Sin mutación detectada. Es un humano.', 'human');
        }
        this.loading = false;
        // NOTA: Una respuesta 403 es manejada en el bloque 'error' si el API no devuelve JSON
      },
      error: (err: any) => {
        // Este bloque maneja errores de red, 400 Bad Request (mala sintaxis del ADN), o 403 Forbidden sin cuerpo JSON.
        if (err.status === 403) {
          this.setResult('Sin mutación detectada. Es un humano.', 'human');
        } else {
          console.error('Error del servidor:', err);
          this.setResult(`Error de API: ${err.statusText} (${err.status})`, 'error');
        }
        this.loading = false;
      }
    });
  }

  /**
   * Helper para establecer el mensaje y el estado visual.
   */
  setResult(message: string, status: 'mutant' | 'human' | 'error'): void {
    this.resultMessage = message;
    this.mutationStatus = status;
  }
}