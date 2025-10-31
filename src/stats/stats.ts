import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { DnaApi } from '../dna/dna-api';

//STATS.COMPONENT

@Component({
  selector: 'app-stats',
  standalone: false,
  templateUrl: './stats.html',
  styleUrl: './stats.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stats implements OnInit {
stats: any = {}; // Objeto para guardar los datos
  loading = true;

  constructor(private dnaApi: DnaApi) { }

  ngOnInit(): void {
    this.fetchStats();
  }

  fetchStats(): void {
    // 1. Llama al servicio que se comunica con Laravel GET /stats
    this.dnaApi.getStats().subscribe({
      next: (data: any) => {
        this.stats = data; // Recibe el JSON de Laravel
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar estadísticas', err);
        this.loading = false;
        // Aquí puedes mostrar un mensaje de error en la vista
      }
    });
  }
  
}
