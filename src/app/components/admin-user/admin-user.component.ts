import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
    selector: 'app-admin-user',
    templateUrl: './admin-user.component.html',
    styleUrls: ['./admin-user.component.css']
})
export class AdminUserComponent implements OnInit {
    usuarios: User[] = [];
    usuarioEnEdicion: number | null = null;
    searchTerm$ = new Subject<string>();

    // Modal state
    showDeleteModal: boolean = false;
    userIdToDelete: number | null = null;
    userNameToDelete: string = '';
    deleteError: string = '';

    // Toast state
    toastVisible: boolean = false;
    toastMessage: string = '';
    toastType: 'success' | 'info' | 'delete' = 'info';

    constructor(private userService: UserService) { }

    ngOnInit(): void {
        this.cargarUsuarios();

        // Setup debounced search
        this.searchTerm$.pipe(
            debounceTime(300),
            distinctUntilChanged()
        ).subscribe(term => {
            this.cargarUsuarios(term);
        });
    }

    cargarUsuarios(searchTerm?: string): void {
        this.userService.getUsuarios(searchTerm).subscribe({
            next: (usuarios) => {
                this.usuarios = usuarios;
            },
            error: (error) => {
                console.error('Error al cargar usuarios:', error);
            }
        });
    }

    onSearchInput(term: string): void {
        this.searchTerm$.next(term);
    }

    iniciarEdicion(userId: number): void {
        this.usuarioEnEdicion = userId;
    }

    cancelarEdicion(usuario: User): void {
        this.usuarioEnEdicion = null;
        // Reset form values back to original
    }

    guardarUsuario(usuario: User): void {
        // Get updated values from form
        const nombreInput = document.querySelector(`#nombre-${usuario.id}`) as HTMLInputElement;
        const emailInput = document.querySelector(`#email-${usuario.id}`) as HTMLInputElement;
        const telInput = document.querySelector(`#tel-${usuario.id}`) as HTMLInputElement;

        const datosActualizados = {
            nombreCompleto: nombreInput.value,
            email: emailInput.value,
            telefono: telInput.value
        };

        // Check if no changes
        if (datosActualizados.nombreCompleto === usuario.nombreCompleto &&
            datosActualizados.email === usuario.email &&
            datosActualizados.telefono === (usuario.telefono || '')) {
            this.showToast('No se aplicaron cambios', 'info');
            this.usuarioEnEdicion = null;
            return;
        }

        this.userService.updateUsuario(usuario.id, datosActualizados).subscribe({
            next: () => {
                // Update local data
                usuario.nombreCompleto = datosActualizados.nombreCompleto;
                usuario.email = datosActualizados.email;
                usuario.telefono = datosActualizados.telefono || '';
                this.usuarioEnEdicion = null;
                this.showToast('Se ha editado correctamente la información', 'success');
            },
            error: (error) => {
                alert(`Error al guardar: ${error.message}`);
            }
        });
    }

    mostrarModalEliminar(usuario: User): void {
        this.userIdToDelete = usuario.id;
        this.userNameToDelete = usuario.nombreCompleto;
        this.deleteError = '';
        this.showDeleteModal = true;
    }

    cerrarModal(): void {
        this.showDeleteModal = false;
        this.userIdToDelete = null;
    }

    confirmarEliminacion(): void {
        if (!this.userIdToDelete) return;

        this.userService.deleteUsuario(this.userIdToDelete).subscribe({
            next: () => {
                this.usuarios = this.usuarios.filter(u => u.id !== this.userIdToDelete);
                this.showDeleteModal = false;
                this.showToast('El usuario se ha eliminado correctamente', 'delete');
                this.userIdToDelete = null;
            },
            error: (error) => {
                this.deleteError = error.message || 'Error al eliminar usuario';
            }
        });
    }

    showToast(message: string, type: 'success' | 'info' | 'delete'): void {
        this.toastMessage = message;
        this.toastType = type;
        this.toastVisible = true;

        setTimeout(() => {
            this.toastVisible = false;
        }, 3000);
    }
}
