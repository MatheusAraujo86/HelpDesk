import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, Trash2, Eye } from 'lucide-react';
import { useTicket, useUI } from "../context/hooks";
import { PRIORITY_OPTIONS, getPriorityLabel, getPriorityColor } from '../constants/priority.js';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import Modal from '../components/common/Modal.jsx';
import Loading from '../components/common/Loading.jsx';
import './TicketsList.css';

const TicketsList = () => {
  const { filters, setFilters, getFilteredTickets, deleteTicket, loading } = useTicket();
  const { addToast } = useUI();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedTickets, setSelectedTickets] = useState(null);

  const filteredTickets = getFilteredTickets();

  const handleSearch = (e) => {
    setFilters({ ...filters, search: e.target.value });
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, status: e.target.value });
  };

  const handlePriorityFilterChange = (e) => {
    setFilters({ ...filters, priority: e.target.value });
  };

  const handleDelete = () => {
    deleteTicket(selectedTickets.id);
    addToast('Chamado deletado com sucesso', 'success');
    setDeleteModalOpen(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      open: 'status-open',
      in_progress: 'status-progress',
      resolved: 'status-resolved'
    };
    return colors[status] || '';
  };

  const getStatusLabel = (status) => {
    const labels = {
      open: 'Aberto',
      in_progress: 'Em Andamento',
      resolved: 'Resolvido'
    };
    return labels[status] || status;
  };

  if (loading) return <Loading />;

  return (
    <div className="tickets-list">
      <div className="tickets-header">
        <h1>Meus Chamados</h1>
        <Link to="/tickets/create">
          <Button variant="primary">
            <Plus className="w-4 h-4" />
            Novo Chamado
          </Button>
        </Link>
      </div>

      <Card>
        <div className="tickets-filters">
          <div className="filter-group">
            <Search className="filter-icon" />
            <input
              type="text"
              placeholder="Buscar chamados..."
              value={filters.search}
              onChange={handleSearch}
              className="filter-input"
            />
          </div>

          <div className="filter-group">
            <Filter className="filter-icon" />
            <select 
              value={filters.status} 
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="all">Todos os Status</option>
              <option value="open">Abertos</option>
              <option value="in_progress">Em Andamento</option>
              <option value="resolved">Resolvidos</option>
            </select>
          </div>

          <div className="filter-group">
            <Filter className="filter-icon" />
            <select 
              value={filters.priority} 
              onChange={handlePriorityFilterChange}
              className="filter-select"
            >
              <option value="all">Todos os Níveis</option>
              {PRIORITY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredTickets.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum chamado encontrado</p>
          </div>
        ) : (
          <div className="tickets-grid">
            {filteredTickets.map(ticket => (
              <div key={ticket.id} className="ticket-card">
                <div className="ticket-header">
                  <h3>{ticket.title}</h3>
                  <div className="ticket-badges">
                    <span className={`ticket-status ${getStatusColor(ticket.status)}`}>
                      {getStatusLabel(ticket.status)}
                    </span>
                    <span 
                      className="ticket-priority"
                      style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                      title={`Urgência: ${getPriorityLabel(ticket.priority)}`}
                    >
                      {getPriorityLabel(ticket.priority)}
                    </span>
                  </div>
                </div>
                <p className="ticket-description">{ticket.description}</p>
                <div className="ticket-footer">
                  <span className="ticket-date">{ticket.createdAt}</span>
                  <div className="ticket-actions">
                    <Link to={`/tickets/${ticket.id}`} title="Visualizar">
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button 
                      onClick={() => {
                        setSelectedTickets(ticket);
                        setDeleteModalOpen(true);
                      }}
                      title="Deletar"
                      className="action-delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal 
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirmar Exclusão"
        footer={
          <div className="modal-actions">
            <Button 
              variant="secondary"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button 
              variant="danger"
              onClick={handleDelete}
            >
              Deletar
            </Button>
          </div>
        }
      >
        <p>Tem certeza que deseja deletar este chamado? Esta ação não pode ser desfeita.</p>
      </Modal>
    </div>
  );
};

export default TicketsList;
