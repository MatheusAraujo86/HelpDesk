import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTicket } from "../context/hooks";
import { PRIORITY_LEVELS, getPriorityLabel } from '../constants/priority.js';
import Card from '../components/common/Card.jsx';
import Loading from '../components/common/Loading.jsx';
import './Dashboard.css';

const Dashboard = () => {
  const { tickets, loading } = useTicket();
  
  if (loading) return <Loading />;

  const stats = {
    open: tickets.filter(t => t.status === 'open').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
    total: tickets.length
  };

  const priorityStats = {
    low: tickets.filter(t => t.priority === 'low').length,
    medium: tickets.filter(t => t.priority === 'medium').length,
    high: tickets.filter(t => t.priority === 'high').length,
    critical: tickets.filter(t => t.priority === 'critical').length
  };

  const chartData = [
    { name: 'Abertos', value: stats.open, fill: '#ef4444' },
    { name: 'Em Andamento', value: stats.in_progress, fill: '#f59e0b' },
    { name: 'Resolvidos', value: stats.resolved, fill: '#10b981' }
  ];

  const priorityChartData = [
    { name: getPriorityLabel('low'), value: priorityStats.low, fill: PRIORITY_LEVELS.low.color },
    { name: getPriorityLabel('medium'), value: priorityStats.medium, fill: PRIORITY_LEVELS.medium.color },
    { name: getPriorityLabel('high'), value: priorityStats.high, fill: PRIORITY_LEVELS.high.color },
    { name: getPriorityLabel('critical'), value: priorityStats.critical, fill: PRIORITY_LEVELS.critical.color }
  ];

  const barData = [
    { status: 'Abertos', quantidade: stats.open },
    { status: 'Em Andamento', quantidade: stats.in_progress },
    { status: 'Resolvidos', quantidade: stats.resolved }
  ];

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="dashboard-stats">
        <Card>
          <div className="stat-card">
            <div className="stat-label">Chamados Abertos</div>
            <div className="stat-value stat-open">{stats.open}</div>
          </div>
        </Card>
        
        <Card>
          <div className="stat-card">
            <div className="stat-label">Em Andamento</div>
            <div className="stat-value stat-progress">{stats.in_progress}</div>
          </div>
        </Card>
        
        <Card>
          <div className="stat-card">
            <div className="stat-label">Resolvidos</div>
            <div className="stat-value stat-resolved">{stats.resolved}</div>
          </div>
        </Card>
        
        <Card>
          <div className="stat-card">
            <div className="stat-label">Total</div>
            <div className="stat-value stat-total">{stats.total}</div>
          </div>
        </Card>
      </div>

      <div className="dashboard-stats">
        <h3 style={{ gridColumn: '1 / -1', marginTop: '20px', marginBottom: '10px' }}>Chamados por Urgência</h3>
        <Card>
          <div className="stat-card">
            <div className="stat-label">Críticos</div>
            <div className="stat-value" style={{ color: PRIORITY_LEVELS.critical.color }}>{priorityStats.critical}</div>
          </div>
        </Card>
        
        <Card>
          <div className="stat-card">
            <div className="stat-label">Altos</div>
            <div className="stat-value" style={{ color: PRIORITY_LEVELS.high.color }}>{priorityStats.high}</div>
          </div>
        </Card>
        
        <Card>
          <div className="stat-card">
            <div className="stat-label">Médios</div>
            <div className="stat-value" style={{ color: PRIORITY_LEVELS.medium.color }}>{priorityStats.medium}</div>
          </div>
        </Card>
        
        <Card>
          <div className="stat-card">
            <div className="stat-label">Baixos</div>
            <div className="stat-value" style={{ color: PRIORITY_LEVELS.low.color }}>{priorityStats.low}</div>
          </div>
        </Card>
      </div>

      <div className="dashboard-charts">
        <Card>
          <h3 className="chart-title">Distribuição de Chamados</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="chart-title">Resumo por Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantidade" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="chart-title">Distribuição por Urgência</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {priorityChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
