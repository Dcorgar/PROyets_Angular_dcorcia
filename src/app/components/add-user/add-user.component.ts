import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
    selector: 'app-add-user',
    templateUrl: './add-user.component.html',
    styleUrls: ['./add-user.component.css']
})
export class AddUserComponent {
    registerForm: FormGroup;
    showSuccess: boolean = false;
    errorMessage: string = '';
    showError: boolean = false;
    showPassword: boolean = false;
    isSubmitting: boolean = false;

    constructor(
        private fb: FormBuilder,
        private userService: UserService
    ) {
        this.registerForm = this.fb.group({
            nombreCompleto: ['', [Validators.required, Validators.maxLength(100)]],
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
            telefono: ['', Validators.maxLength(15)],
            codigoEmpresa: ['', Validators.required]
        });
    }

    get showCancelButton(): boolean {
        return Object.values(this.registerForm.value).some(val =>
            typeof val === 'string' && val.length > 0
        );
    }

    togglePasswordVisibility(): void {
        this.showPassword = !this.showPassword;
    }

    onSubmit(): void {
        if (this.registerForm.invalid) {
            return;
        }

        this.showSuccess = false;
        this.showError = false;
        this.isSubmitting = true;

        const registerData = this.registerForm.value;

        this.userService.register(registerData).subscribe({
            next: (response) => {
                // Registro exitoso - mostrar mensaje de éxito
                this.showSuccess = true;
                this.registerForm.reset();
                setTimeout(() => {
                    this.showSuccess = false;
                }, 3000);
                this.isSubmitting = false;
            },
            error: (error) => {
                // Verificar si es realmente un error o éxito con formato extraño
                console.log('Response:', error);

                // Si el status es 200 o 201, tratarlo como éxito
                if (error.status === 200 || error.status === 201) {
                    this.showSuccess = true;
                    this.registerForm.reset();
                    setTimeout(() => {
                        this.showSuccess = false;
                    }, 3000);
                } else {
                    this.errorMessage = 'Error al registrar usuario. Por favor intenta de nuevo.';
                    this.showError = true;
                }
                this.isSubmitting = false;
            }
        });
    }

    onCancel(): void {
        this.registerForm.reset();
        this.showSuccess = false;
        this.showError = false;
        this.showPassword = false;
    }

    // Input sanitization methods
    onNombreInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        input.value = input.value.replace(/[^a-zA-Z0-9 ]/g, '');
        this.registerForm.patchValue({ nombreCompleto: input.value });
    }

    onEmailInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        input.value = input.value.replace(/[^a-zA-Z0-9@._-]/g, '');
        this.registerForm.patchValue({ email: input.value });
    }

    onTelefonoInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        input.value = input.value.replace(/\D/g, '');
        this.registerForm.patchValue({ telefono: input.value });
    }

    onCodigoEmpresaInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        input.value = input.value.replace(/[^a-zA-Z0-9-]/g, '');
        this.registerForm.patchValue({ codigoEmpresa: input.value });
    }
}
