export interface Task {
    id: number;
    nombre: string;
    prioridad: number; // 0=Baja, 1=Media, 2=Alta
    fechaVencimiento: string; // ISO date string
}

export interface PrioridadInfo {
    texto: string;
    clase: string;
}
