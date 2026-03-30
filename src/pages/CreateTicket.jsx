import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTicket, useUI, useAuth } from "../context/hooks";
import { PRIORITY_OPTIONS } from '../constants/priority.js';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import './CreateTicket.css';

const CreateTicket = () => {
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'medium' });
  const [loading, setLoading] = useState(false);
  const { createTicket } = useTicket();
  const { addToast } = useUI();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addToast('Título é obrigatório', 'error');
      return;
    }

    setLoading(true);
    try {
      createTicket({
        ...formData,
        userId: user.id
      });
      addToast('Chamado criado com sucesso!', 'success');
      navigate('/tickets');
    } catch (error) {
      addToast('Erro ao criar chamado', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-ticket">
      <h1>Novo Chamado</h1>

      <Card>
        <form onSubmit={handleSubmit} className="ticket-form">
          <div className="form-group">
            <label htmlFor="title">Título *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Descreva brevemente o problema"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Descrição</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Forneça detalhes adicionais sobre o problema"
              rows={6}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Nível de Urgência</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              disabled={loading}
            >
              {PRIORITY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <Button 
              type="button"
              variant="secondary"
              onClick={() => navigate('/tickets')}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              type="submit"
              loading={loading}
            >
              Criar Chamado
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreateTicket;
