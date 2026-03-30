import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2 } from 'lucide-react';
import { useTicket, useUI } from "../context/hooks";
import { PRIORITY_OPTIONS, getPriorityLabel, getPriorityColor } from '../constants/priority.js';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import Modal from '../components/common/Modal.jsx';
import Loading from '../components/common/Loading.jsx';
import './TicketDetails.css';

const TicketDetails = () => {
  const { id } = useParams();
  const { getTicket, updateTicket } = useTicket();
  const { addToast } = useUI();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const ticket = getTicket(parseInt(id));

  React.useEffect(() => {
    if (ticket) {
      setFormData(ticket);
    }
  }, [ticket]);

  if (!ticket) {
    return <Loading />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateTicket(ticket.id, formData);
    addToast('Chamado atualizado com sucesso!', 'success');
    setEditMode(false);
  };

  const getStatusLabel = (status) => {
    const labels = {
      open: 'Aberto',
      in_progress: 'Em Andamento',
      resolved: 'Resolvido'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      open: 'status-open',
      in_progress: 'status-progress',
      resolved: 'status-resolved'
    };
    return colors[status] || '';
  };

  return (
    <div className="ticket-details">
      <button className="back-btn" onClick={() => navigate('/tickets')}>
        <ArrowLeft className="w-4 h-4" />
        Voltar
      </button>

      <Card>
        <div className="details-header">
          <div>
            <h1 className="details-title">{formData.title}</h1>
            <p className="details-id">ID: {formData.id}</p>
          </div>
          <Button 
            variant="secondary"
            size="sm"
            onClick={() => setEditMode(!editMode)}
          >
            <Edit2 className="w-4 h-4" />
            {editMode ? 'Cancelar' : 'Editar'}
          </Button>
        </div>

        <div className="details-grid">
          <div className="detail-field">
            <label>Status</label>
            {editMode ? (
              <select 
                name="status" 
                value={formData.status} 
                onChange={handleChange}
                className="detail-input"
              >
                <option value="open">Aberto</option>
                <option value="in_progress">Em Andamento</option>
                <option value="resolved">Resolvido</option>
              </select>
            ) : (
              <span className={`detail-status ${getStatusColor(formData.status)}`}>
                {getStatusLabel(formData.status)}
              </span>
            )}
          </div>

          <div className="detail-field">
            <label>Nível de Urgência</label>
            {editMode ? (
              <select 
                name="priority" 
                value={formData.priority || 'medium'} 
                onChange={handleChange}
                className="detail-input"
              >
                {PRIORITY_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <span 
                className="detail-priority"
                style={{ color: getPriorityColor(formData.priority) }}
              >
                {getPriorityLabel(formData.priority)}
              </span>
            )}
          </div>

          <div className="detail-field">
            <label>Data de Criação</label>
            <span className="detail-value">{formData.createdAt}</span>
          </div>

          <div className="detail-field">
            <label>Última Atualização</label>
            <span className="detail-value">{formData.updatedAt}</span>
          </div>
        </div>

        <div className="detail-field detail-field-full">
          <label>Descrição</label>
          {editMode ? (
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="detail-input detail-textarea"
              rows={6}
            />
          ) : (
            <p className="detail-description">{formData.description}</p>
          )}
        </div>

        {editMode && (
          <div className="details-actions">
            <Button 
              variant="secondary"
              onClick={() => setEditMode(false)}
            >
              Cancelar
            </Button>
            <Button 
              variant="success"
              onClick={handleSave}
            >
              Salvar Alterações
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default TicketDetails;
