import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useTicket } from '../../hooks/useTicket';
import TicketsList from './TicketsList';

const MyTickets = () => {
  const { user } = useAuth();
  const { tickets, filters, setFilters, getFilteredTickets } = useTicket();

  // Filtrar apenas chamados do usuário logado
  const myTickets = tickets.filter(ticket => ticket.userId === user.id);

  const getFilteredMyTickets = () => {
    return myTickets.filter(ticket => {
      const statusMatch = filters.status === 'all' || ticket.status === filters.status;
      const searchMatch = ticket.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(filters.search.toLowerCase());
      return statusMatch && searchMatch;
    });
  };

  // Simular o hook getFilteredTickets apenas para meus chamados
  const originalGetFilteredTickets = getFilteredTickets;
  
  return (
    <div>
      {/* Aqui você pode renderizar um componente similar a TicketsList mas filtrado */}
      <TicketsList />
    </div>
  );
};

export default MyTickets;
