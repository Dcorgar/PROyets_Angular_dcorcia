import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task, PrioridadInfo } from '../../models/task.model';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
    tareas: Task[] = [];
    loading: boolean = true;
    error: boolean = false;

    constructor(private taskService: TaskService) { }

    ngOnInit(): void {
        this.cargarTareas();
    }

    cargarTareas(): void {
        this.taskService.getMisTareas().subscribe({
            next: (tareas) => {
                this.tareas = tareas;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error al cargar tareas:', error);
                this.error = true;
                this.loading = false;
            }
        });
    }

    obtenerDatosPrioridad(prioridadNum: number): PrioridadInfo {
        switch (prioridadNum) {
            case 0: return { texto: 'Baja', clase: 'badge-low' };
            case 1: return { texto: 'Media', clase: 'badge-medium' };
            case 2: return { texto: 'Alta', clase: 'badge-high' };
            default: return { texto: 'N/A', clase: 'badge-low' };
        }
    }

    formatearFecha(fechaISO: string): string {
        if (!fechaISO) return 'N/A';
        const fecha = new Date(fechaISO);
        return fecha.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }
}
