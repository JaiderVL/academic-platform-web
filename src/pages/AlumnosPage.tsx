import { useState, useEffect } from 'react';
import { Alumno } from '../types';
import alumnoService from '../services/alumnoService';
import { useToast } from '../contexts/ToastContext';

function AlumnosPage() {
  const { showToast } = useToast();
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAlumno, setEditingAlumno] = useState<Alumno | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<Alumno>({
    nombre: '',
    apellido: '',
    email: '',
    fechaNacimiento: '',
  });

  const filteredAlumnos = alumnos.filter(alumno =>
    alumno.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alumno.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alumno.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    loadAlumnos();
  }, []);

  const loadAlumnos = async () => {
    try {
      const data = await alumnoService.getAll();
      setAlumnos(data);
    } catch (error) {
      showToast('Error al cargar alumnos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAlumno?.id) {
        await alumnoService.update(editingAlumno.id, formData);
        showToast('Alumno actualizado exitosamente', 'success');
      } else {
        await alumnoService.create(formData);
        showToast('Alumno creado exitosamente', 'success');
      }
      loadAlumnos();
      resetForm();
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Error al guardar alumno', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Eliminar este alumno?')) {
      try {
        await alumnoService.delete(id);
        showToast('Alumno eliminado exitosamente', 'success');
        loadAlumnos();
      } catch (error) {
        showToast('Error al eliminar alumno', 'error');
      }
    }
  };

  const handleEdit = (alumno: Alumno) => {
    setEditingAlumno(alumno);
    setFormData(alumno);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ nombre: '', apellido: '', email: '', fechaNacimiento: ''});
    setEditingAlumno(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h2>Alumnos</h2>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Nuevo Alumno
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Buscar por nombre, apellido o email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <span className="search-results">
          {filteredAlumnos.length} de {alumnos.length} alumno(s)
        </span>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingAlumno ? 'Editar Alumno' : 'Nuevo Alumno'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Apellido</label>
                <input
                  type="text"
                  value={formData.apellido}
                  onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Fecha de Nacimiento</label>
                <input
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {filteredAlumnos.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>👥 No se encontraron alumnos</p>
          <p style={{ fontSize: '14px', color: '#999' }}>
            {searchTerm 
              ? 'Intenta ajustar el término de búsqueda' 
              : 'Comienza registrando un nuevo alumno'}
          </p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Fecha Nac.</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlumnos.map((alumno) => (
              <tr key={alumno.id}>
                <td>{alumno.id}</td>
                <td>{alumno.nombre}</td>
                <td>{alumno.apellido}</td>
                <td>{alumno.email}</td>
                <td>{alumno.fechaNacimiento}</td>
                <td className="actions">
                  <button className="btn-success" onClick={() => handleEdit(alumno)}>
                    ✏️ Editar
                  </button>
                  <button className="btn-danger" onClick={() => handleDelete(alumno.id!)}>
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AlumnosPage;
