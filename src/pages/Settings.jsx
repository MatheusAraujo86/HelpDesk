import React, { useState } from 'react';
import { useUI } from "../context/hooks";
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import './Settings.css';

const Settings = () => {
  const { theme, toggleTheme, addToast } = useUI();
  const [notifications, setNotifications] = useState({
    newTicket: true,
    statusChange: true,
    comments: true,
    email: true
  });

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    addToast('Preferências de notificação atualizadas', 'success');
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    addToast('Notificações salvas com sucesso!', 'success');
  };

  return (
    <div className="settings">
      <h1>Configurações</h1>

      <div className="settings-grid">
        <Card>
          <h2>Aparência</h2>
          <div className="settings-group">
            <div className="setting-item">
              <div>
                <p className="setting-label">Tema</p>
                <p className="setting-description">
                  Escolha entre tema claro ou escuro
                </p>
              </div>
              <div className="theme-badge">
                {theme === 'light' ? '☀️ Claro' : '🌙 Escuro'}
              </div>
            </div>
            <Button 
              variant="secondary"
              onClick={toggleTheme}
            >
              Alternar Tema
            </Button>
          </div>
        </Card>

        <Card>
          <h2>Notificações</h2>
          <div className="settings-group">
            <div className="toggle-item">
              <div>
                <p className="setting-label">Novos Chamados</p>
                <p className="setting-description">
                  Receber notificações quando um novo chamado for criado
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifications.newTicket}
                onChange={() => handleNotificationChange('newTicket')}
                className="toggle-checkbox"
              />
            </div>

            <div className="toggle-item">
              <div>
                <p className="setting-label">Mudança de Status</p>
                <p className="setting-description">
                  Receber notificações quando o status mudar
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifications.statusChange}
                onChange={() => handleNotificationChange('statusChange')}
                className="toggle-checkbox"
              />
            </div>

            <div className="toggle-item">
              <div>
                <p className="setting-label">Comentários</p>
                <p className="setting-description">
                  Receber notificações quando houver novos comentários
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifications.comments}
                onChange={() => handleNotificationChange('comments')}
                className="toggle-checkbox"
              />
            </div>

            <div className="toggle-item">
              <div>
                <p className="setting-label">Notificações por Email</p>
                <p className="setting-description">
                  Enviar notificações para seu email
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={() => handleNotificationChange('email')}
                className="toggle-checkbox"
              />
            </div>

            <Button 
              variant="success"
              fullWidth
              onClick={handleSaveNotifications}
            >
              Salvar Preferências
            </Button>
          </div>
        </Card>

        <Card>
          <h2>Sobre o Sistema</h2>
          <div className="about-info">
            <div className="about-item">
              <span className="about-label">Versão:</span>
              <span>1.0.0</span>
            </div>
            <div className="about-item">
              <span className="about-label">Sistema:</span>
              <span>HelpDesk v1.0</span>
            </div>
            <div className="about-item">
              <span className="about-label">Desenvolvido com:</span>
              <span>React + Vite</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
