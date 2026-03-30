# 🎫 Sistema HelpDesk - React + Vite

Um sistema completo e profissional de gestão de chamados (tickets) desenvolvido com React e Vite.

## 🚀 Funcionalidades

### Telas Intermediárias (Base do Sistema)

#### 1️⃣ **Login**

- ✅ Autenticação com email e senha
- ✅ Validação de credenciais
- ✅ Mensagens de erro personalizadas
- ✅ Dados de teste inclusos

#### 2️⃣ **Dashboard**

- ✅ Resumo geral de chamados (abertos, em andamento, resolvidos)
- ✅ Gráficos interativos (Pizza e Barras)
- ✅ Métricas em tempo real
- ✅ Total de chamados

#### 3️⃣ **Lista de Chamados**

- ✅ Cards com informações do chamado
- ✅ Filtros por status
- ✅ Busca por texto
- ✅ Botão para novo chamado
- ✅ Ações (visualizar, deletar)

#### 4️⃣ **Criar Chamado**

- ✅ Formulário com título e descrição
- ✅ Validação de campos
- ✅ Botão de salvar
- ✅ Redirecionamento automático

#### 5️⃣ **Detalhes do Chamado**

- ✅ Visualização completa do chamado
- ✅ Modo edição inline
- ✅ Alteração de status
- ✅ Edição de descrição
- ✅ Data de criação e atualização

#### 6️⃣ **Editar Chamado**

- ✅ Alterar status (Aberto, Em Andamento, Resolvido)
- ✅ Editar descrição
- ✅ Salvar alterações com confirmação

### Telas Avançadas (Profissionalismo)

#### 7️⃣ **Perfil do Usuário**

- ✅ Visualizar informações pessoais
- ✅ Editar nome
- ✅ Alterar senha (com validação)
- ✅ Email e função exibidos

#### 8️⃣ **Configurações**

- ✅ Alternar tema (Claro/Escuro)
- ✅ Preferências de notificações
- ✅ Informações sobre o sistema
- ✅ Salvamento de preferências

### Componentes Reutilizáveis

#### 🎨 **Componentes Comuns**

- ✅ **Modal**: Diálogos de confirmação
- ✅ **Toast**: Notificações (sucesso, erro, info)
- ✅ **Button**: Botões com variantes (primary, secondary, danger, success, ghost)
- ✅ **Card**: Containers estilizados
- ✅ **Loading**: Spinner e skeleton screen
- ✅ **ProtectedRoute**: Proteção de rotas

#### 📐 **Componentes de Layout**

- ✅ **Navbar**: Barra de navegação fixa
- ✅ **Sidebar**: Menu lateral responsivo
- ✅ **Layout**: Container principal

## 📊 Arquitetura

### Estrutura de Pastas

```
src/
├── components/
│   ├── common/          # Componentes reutilizáveis
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Loading.jsx
│   │   ├── Modal.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── Toast.jsx
│   └── layout/          # Componentes de layout
│       ├── Layout.jsx
│       ├── Navbar.jsx
│       └── Sidebar.jsx
├── context/             # Context API
│   ├── AuthContext.jsx
│   ├── TicketContext.jsx
│   └── UIContext.jsx
├── hooks/               # Custom hooks
│   ├── useAuth.js
│   ├── useTicket.js
│   └── useUI.js
├── pages/               # Páginas da aplicação
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── TicketsList.jsx
│   ├── CreateTicket.jsx
│   ├── TicketDetails.jsx
│   ├── Profile.jsx
│   ├── Settings.jsx
│   └── MyTickets.jsx
├── services/            # Chamadas de API (preparado para integração)
├── utils/               # Utilitários
└── App.jsx              # Componente principal com Router
```

### State Management

- **AuthContext**: Autenticação e usuário logado
- **TicketContext**: Gerenciamento de chamados
- **UIContext**: Tema, notificações e UI global

## 🔐 Autenticação

### Usuários de Teste

```
📧 Admin:
   Email: admin@helpdesk.com
   Senha: admin123
   Permissões: Acesso total

👤 Usuário:
   Email: user@helpdesk.com
   Senha: user123
   Permissões: Visualizar seus chamados
```

## 🎯 Funcionalidades Técnicas

### Responsividade

- ✅ Mobile First
- ✅ Breakpoints em 640px, 768px, 1024px
- ✅ Menu lateral colapsável

### UI/UX

- ✅ Transições suaves
- ✅ Hover effects
- ✅ Loading states
- ✅ Notificações toast
- ✅ Confirmações modais
- ✅ Feedback visual

### Performance

- ✅ Code splitting com React Router
- ✅ Lazy loading preparado
- ✅ Otimização de renders

## 🛠️ Instalação e Execução

### Requisitos

- Node.js 16+
- npm ou yarn

### Setup

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm start

# Construir para produção
npm build

# Preview da build
npm preview
```

## 📚 Dependências Principais

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^7.13.2",
  "lucide-react": "^1.7.0",
  "recharts": "^3.8.1",
  "axios": "^1.14.0"
}
```

## 🎨 Paleta de Cores

- **Primária**: #3b82f6 (Azul)
- **Sucesso**: #10b981 (Verde)
- **Perigo**: #ef4444 (Vermelho)
- **Aviso**: #f59e0b (Laranja)
- **Background**: #f9fafb
- **Texto**: #1f2937

## 📝 Próximos Passos (Integrações)

1. **Backend API**
   - Integrar com API REST
   - Autenticação JWT
   - Persistência de dados

2. **Funcionalidades Avançadas**
   - Comentários no chamado
   - Histórico de alterações
   - Gestão de usuários (admin)
   - Relatórios e análises

3. **Melhorias**
   - Tema escuro completo
   - Notificações em tempo real (WebSocket)
   - Exportar relatórios (PDF)
   - Multi-idioma

## 📄 Licença

MIT

---

**Desenvolvido com ❤️ usando React + Vite**
