import { useState, useEffect } from 'react';
import { Nota, Alumno, Materia } from '../types';
import notaService from '../services/notaService';
import alumnoService from '../services/alumnoService';
import materiaService from '../services/materiaService';
import { useToast } from '../contexts/ToastContext';

function NotasPage() {
  const { showToast } = useToast();
  const [notas, setNotas] = useState<Nota[]>([]);
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | 'none'>('none');
  const [filterMin, setFilterMin] = useState<number>(0);
  const [formData, setFormData] = useState<Nota>({
    alumnoId: 0,
    materiaId: 0,
    valor: 0,
    fechaRegistro: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [notasData, alumnosData, materiasData] = await Promise.all([
        notaService.getAll(),
        alumnoService.getAll(),
        materiaService.getAll(),
      ]);
      setNotas(notasData);
      setAlumnos(alumnosData);
      setMaterias(materiasData);
    } catch (error) {
      showToast('Error al cargar datos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredAndSortedNotas = () => {
    let result = notas;

    if (searchTerm) {
      result = result.filter(nota =>
        nota.alumnoNombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        nota.materiaNombre?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterMin > 0) {
      result = result.filter(nota => nota.valor >= filterMin);
    }

    if (sortOrder === 'asc') {
      result = [...result].sort((a, b) => a.valor - b.valor);
    } else if (sortOrder === 'desc') {
      result = [...result].sort((a, b) => b.valor - a.valor);
    }

    return result;
  };

  const filteredNotas = getFilteredAndSortedNotas();

  const getBadgeInfo = (valor: number) => {
    if (valor >= 4.5) return { label: 'EXCELENTE', className: 'badge-excelente' };
    if (valor >= 3.0) return { label: 'APROBADO', className: 'badge-aprobado' };
    return { label: 'REPROBADO', className: 'badge-reprobado' };
  };

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault();
    try {
      await notaService.create(formData);
      showToast('Nota registrada exitosamente', 'success');
      loadData();
      resetForm();
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Error al guardar nota', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Eliminar esta nota?')) {
      try {
        await notaService.delete(id);
        showToast('Nota eliminada exitosamente', 'success');
        loadData();
      } catch (error) {
        showToast('Error al eliminar nota', 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      alumnoId: 0,
      materiaId: 0,
      valor: 0,
      fechaRegistro: new Date().toISOString().split('T')[0],
    });
    setShowForm(false);
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h2>Notas</h2>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Nueva Nota
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Buscar por alumno o materia..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <span className="search-results">
          {filteredNotas.length} de {notas.length} nota(s)
        </span>
      </div>

      <div className="filters-bar">
        <div className="filter-group">
          <label>Nota mínima:</label>
          <select 
            value={filterMin} 
            onChange={(e) => setFilterMin(parseFloat(e.target.value))}
            className="filter-select"
          >
            <option value="0">Todas</option>
            <option value="3.0">Aprobadas (≥ 3.0)</option>
            <option value="4.0">Buenas (≥ 4.0)</option>
            <option value="4.5">Excelentes (≥ 4.5)</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Ordenar:</label>
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc' | 'none')}
            className="filter-select"
          >
            <option value="none">Sin orden</option>
            <option value="desc">Mayor a Menor</option>
            <option value="asc">Menor a Mayor</option>
          </select>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Registrar Nueva Nota</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Alumno</label>
                <select
                  value={formData.alumnoId}
                  onChange={(e) => setFormData({ ...formData, alumnoId: parseInt(e.target.value) })}
                  required
                >
                  <option value="0">Seleccionar Alumno</option>
                  {alumnos.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nombre} {a.apellido}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Materia</label>
                <select
                  value={formData.materiaId}
                  onChange={(e) => setFormData({ ...formData, materiaId: parseInt(e.target.value) })}
                  required
                >
                  <option value="0">Seleccionar Materia</option>
                  {materias.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nombre} ({m.codigo})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Nota (0.0 - 5.0)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formData.valor}
                  onChange={(e) => setFormData({ ...formData, valor: parseFloat(e.target.value) })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Fecha de Registro</label>
                <input
                  type="date"
                  value={formData.fechaRegistro}
                  onChange={(e) => setFormData({ ...formData, fechaRegistro: e.target.value })}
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

      {filteredNotas.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          margin: '20px 0'
        }}>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>📋 No se encontraron notas</p>
          <p style={{ fontSize: '14px', color: '#999' }}>
            {searchTerm || filterMin > 0 || sortOrder !== 'none' 
              ? 'Intenta ajustar los filtros de búsqueda' 
              : 'Comienza registrando una nueva nota'}
          </p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Alumno</th>
              <th>Materia</th>
              <th>Nota</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredNotas.map((nota) => (
              <tr key={nota.id}>
                <td>{nota.id}</td>
                <td>{nota.alumnoNombre}</td>
                <td>{nota.materiaNombre}</td>
                <td>
                  <div className="nota-cell">
                    <strong className={nota.valor >= 3.0 ? 'nota-aprobada' : 'nota-reprobada'}>
                      {nota.valor.toFixed(1)}
                    </strong>
                    <span className={`badge ${getBadgeInfo(nota.valor).className}`}>
                      {getBadgeInfo(nota.valor).label}
                    </span>
                  </div>
                </td>
                <td>{nota.fechaRegistro}</td>
                <td className="actions">
                  <button className="btn-danger" onClick={() => handleDelete(nota.id!)}>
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

export default NotasPage;
