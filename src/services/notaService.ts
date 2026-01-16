import api from './api';
import { Nota } from '../types';

export const notaService = {
  getAll: async (): Promise<Nota[]> => {
    const response = await api.get('/notas');
    return response.data;
  },

  getByAlumno: async (alumnoId: number): Promise<Nota[]> => {
    const response = await api.get(`/notas/alumno/${alumnoId}`);
    return response.data;
  },

  getByMateria: async (materiaId: number): Promise<Nota[]> => {
    const response = await api.get(`/notas/materia/${materiaId}`);
    return response.data;
  },

  create: async (nota: Nota): Promise<Nota> => {
    const response = await api.post('/notas', nota);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/notas/${id}`);
  },
};

export default notaService;
