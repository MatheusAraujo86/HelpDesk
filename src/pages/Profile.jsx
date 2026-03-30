import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useUI } from '../../hooks/useUI';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { addToast } = useUI();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(user || {});
  const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    if (!formData.name.trim()) {
      addToast('Nome é obrigatório', 'error');
      return;
    }
    updateProfile(formData);
    addToast('Perfil atualizado com sucesso!', 'success');
    setEditMode(false);
  };

  const handleChangePassword = () => {
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      addToast('Todos os campos de senha são obrigatórios', 'error');
      return;
    }
    if (passwordData.new !== passwordData.confirm) {
      addToast('As senhas não conferem', 'error');
      return;
    }
    // Simular mudança de senha
    addToast('Senha alterada com sucesso!', 'success');
    setPasswordData({ current: '', new: '', confirm: '' });
  };

  return (
    <div className="profile">
      <h1>Meu Perfil</h1>

      <div className="profile-grid">
        <Card>
          <h2>Informações Pessoais</h2>
          
          <div className="profile-info">
            <div className="info-group">
              <label>Nome</label>
              {editMode ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="profile-input"
                />
              ) : (
                <p className="profile-value">{formData.name}</p>
              )}
            </div>

            <div className="info-group">
              <label>Email</label>
              <p className="profile-value">{formData.email}</p>
              <small>Email não pode ser alterado</small>
            </div>

            <div className="info-group">
              <label>Função</label>
              <p className="profile-value profile-badge">{formData.role}</p>
            </div>
          </div>

          <div className="profile-actions">
            {editMode ? (
              <>
                <Button 
                  variant="secondary"
                  onClick={() => {
                    setEditMode(false);
                    setFormData(user);
                  }}
                >
                  Cancelar
                </Button>
                <Button 
                  variant="success"
                  onClick={handleSaveProfile}
                >
                  Salvar
                </Button>
              </>
            ) : (
              <Button 
                variant="primary"
                onClick={() => setEditMode(true)}
              >
                Editar Perfil
              </Button>
            )}
          </div>
        </Card>

        <Card>
          <h2>Alterar Senha</h2>
          
          <div className="password-form">
            <div className="info-group">
              <label>Senha Atual</label>
              <input
                type="password"
                name="current"
                value={passwordData.current}
                onChange={handlePasswordChange}
                className="profile-input"
                placeholder="Digite sua senha atual"
              />
            </div>

            <div className="info-group">
              <label>Nova Senha</label>
              <input
                type="password"
                name="new"
                value={passwordData.new}
                onChange={handlePasswordChange}
                className="profile-input"
                placeholder="Digite sua nova senha"
              />
            </div>

            <div className="info-group">
              <label>Confirmar Senha</label>
              <input
                type="password"
                name="confirm"
                value={passwordData.confirm}
                onChange={handlePasswordChange}
                className="profile-input"
                placeholder="Confirme sua nova senha"
              />
            </div>

            <div className="password-info">
              <small>A senha deve ter pelo menos 8 caracteres</small>
            </div>
          </div>

          <Button 
            variant="primary"
            onClick={handleChangePassword}
            fullWidth
          >
            Alterar Senha
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
