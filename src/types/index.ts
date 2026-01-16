export interface Alumno {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  fechaNacimiento: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Materia {
  id?: number;
  nombre: string;
  codigo: string;
  creditos: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Nota {
  id?: number;
  alumnoId: number;
  alumnoNombre?: string;
  materiaId: number;
  materiaNombre?: string;
  valor: number;
  fechaRegistro: string;
  createdAt?: string;
}
