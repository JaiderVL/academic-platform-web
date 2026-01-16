import { useState, useEffect } from 'react';
import { Materia } from '../types';
import materiaService from '../services/materiaService';
import { useToast } from '../contexts/ToastContext';

function MateriasPage() {
  const { showToast } = useToast();
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMateria, setEditingMateria] = useState<Materia | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<Materia>({
    nombre: '',
    codigo: '',
    creditos: 1,
  });

  const filteredMaterias = materias.filter(materia =>
    materia.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    materia.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    loadMaterias();
  }, []);

  const loadMaterias = async () => {
    try {
      const data = await materiaService.getAll();
      setMaterias(data);
    } catch (error) {
      showToast('Error al cargar materias', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingMateria?.id) {
        await materiaService.update(editingMateria.id, formData);
        showToast('Materia actualizada exitosamente', 'success');
      } else {
        await materiaService.create(formData);
        showToast('Materia creada exitosamente', 'success');
      }
      loadMaterias();
      resetForm();
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Error al guardar materia', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Eliminar esta materia?')) {
      try {
        await materiaService.delete(id);
        showToast('Materia eliminada exitosamente', 'success');
        loadMaterias();
      } catch (error) {
        showToast('Error al eliminar materia', 'error');
      }
    }
  };

  const handleEdit = (materia: Materia) => {
    setEditingMateria(materia);
    setFormData(materia);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ nombre: '', codigo: '', creditos: 1 });
    setEditingMateria(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h2>Materias</h2>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Nueva Materia
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Buscar por nombre o código..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <span className="search-results">
          {filteredMaterias.length} de {materias.length} materia(s)
        </span>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingMateria ? 'Editar Materia' : 'Nueva Materia'}</h3>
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
                <label>Código</label>
                <input
                  type="text"
                  placeholder="ej: MAT101"
                  value={formData.codigo}
                  onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Créditos</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.creditos}
                  onChange={(e) => setFormData({ ...formData, creditos: parseInt(e.target.value) })}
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


      {filteredMaterias.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>📚 No se encontraron materias</p>
          <p style={{ fontSize: '14px', color: '#999' }}>
            {searchTerm 
              ? 'Intenta ajustar el término de búsqueda' 
              : 'Comienza registrando una nueva materia'}
          </p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Código</th>
              <th>Créditos</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredMaterias.map((materia) => (
              <tr key={materia.id}>
                <td>{materia.id}</td>
                <td>{materia.nombre}</td>
                <td><code>{materia.codigo}</code></td>
                <td>{materia.creditos}</td>
                <td className="actions">
                  <button className="btn-success" onClick={() => handleEdit(materia)}>
                    ✏️ Editar
                  </button>
                  <button className="btn-danger" onClick={() => handleDelete(materia.id!)}>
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

export default MateriasPage;
