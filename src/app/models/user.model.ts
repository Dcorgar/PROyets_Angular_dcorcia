export interface User {
    id: number;
    nombreCompleto: string;
    email: string;
    password: string;
    telefono?: string;
}

export interface LoginRequest {
    codigoEmpresa: string;
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
}

export interface RegisterRequest {
    nombreCompleto: string;
    email: string;
    password: string;
    telefono?: string;
    codigoEmpresa: string;
}
