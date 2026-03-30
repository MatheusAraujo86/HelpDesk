import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import Button from '../../components/common/Button';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const { addToast } = useUI();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = login(email, password);
    setLoading(false);

    if (result.success) {
      addToast('Login realizado com sucesso!', 'success');
      navigate('/dashboard');
    } else {
      setError(result.error);
      addToast(result.error, 'error');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">HelpDesk</h1>
        <p className="login-subtitle">Sistema de Gestão de Chamados</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              disabled={loading}
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Senha</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={loading}
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <Button 
            type="submit" 
            fullWidth 
            loading={loading}
          >
            Entrar
          </Button>
        </form>

        <div className="login-help">
          <p className="login-help-text">Dados de teste:</p>
          <p><strong>Admin:</strong> admin@helpdesk.com / admin123</p>
          <p><strong>Usuário:</strong> user@helpdesk.com / user123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
