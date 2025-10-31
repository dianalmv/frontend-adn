import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { DnaApi } from '../dna/dna-api';
//HISTORY-TABLE.COMPONENT
interface DnaRecord {
  sequence: string; // La cadena de ADN
  result: string;   // El resultado ('Mutación' o 'Sin Mutación')
  date: string;     // La fecha formateada
}
@Component({
  selector: 'app-history-table',
  standalone: false,
  templateUrl: './history-table.html',
  styleUrl: './history-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoryTable implements OnInit{
// Almacenará el array de historial de la API
  historyList: DnaRecord[] = []; 
  loading = true;
  error = false;
  
  // Nombres de las columnas para la tabla
  displayedColumns: string[] = ['date', 'sequence', 'result'];

  constructor(private dnaApi: DnaApi) { }

  ngOnInit(): void {
    this.fetchHistory();
  }

  fetchHistory(): void {
    this.dnaApi.getList().subscribe({
      next: (data: any) => {
        // La API de Laravel devuelve el array mapeado [sequence, result, date]
        this.historyList = data; 
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar el historial', err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}