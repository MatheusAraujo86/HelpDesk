import React, { createContext, useState, useEffect } from 'react';

export const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState({ status: 'all', search: '' });
  const [loading, setLoading] = useState(false);

  // Carregar dados iniciais
  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    setLoading(true);
    // Simular chamada à API
    const mockTickets = [
      { id: 1, title: 'Problema com login', description: 'Não consigo acessar o sistema', status: 'open', userId: 2, createdAt: '2026-03-25', updatedAt: '2026-03-25' },
      { id: 2, title: 'Dúvida sobre relatórios', description: 'Como exportar relatórios em PDF?', status: 'in_progress', userId: 2, createdAt: '2026-03-24', updatedAt: '2026-03-28' },
      { id: 3, title: 'Sistema fora do ar', description: 'O servidor não responde', status: 'resolved', userId: 1, createdAt: '2026-03-20', updatedAt: '2026-03-22' },
    ];
    setTickets(mockTickets);
    setLoading(false);
  };

  const createTicket = (ticketData) => {
    const newTicket = {
      id: Math.max(...tickets.map(t => t.id), 0) + 1,
      ...ticketData,
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      history: [],
      comments: []
    };
    setTickets([...tickets, newTicket]);
    return newTicket;
  };

  const updateTicket = (id, updates) => {
    setTickets(tickets.map(ticket =>
      ticket.id === id
        ? { ...ticket, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
        : ticket
    ));
  };

  const deleteTicket = (id) => {
    setTickets(tickets.filter(ticket => ticket.id !== id));
  };

  const getTicket = (id) => {
    return tickets.find(ticket => ticket.id === id);
  };

  const getFilteredTickets = () => {
    return tickets.filter(ticket => {
      const statusMatch = filters.status === 'all' || ticket.status === filters.status;
      const searchMatch = ticket.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(filters.search.toLowerCase());
      return statusMatch && searchMatch;
    });
  };

  const getStats = () => {
    return {
      open: tickets.filter(t => t.status === 'open').length,
      in_progress: tickets.filter(t => t.status === 'in_progress').length,
      resolved: tickets.filter(t => t.status === 'resolved').length,
      total: tickets.length
    };
  };

  return (
    <TicketContext.Provider value={{
      tickets,
      filters,
      loading,
      setFilters,
      createTicket,
      updateTicket,
      deleteTicket,
      getTicket,
      getFilteredTickets,
      getStats,
      loadTickets
    }}>
      {children}
    </TicketContext.Provider>
  );
};
