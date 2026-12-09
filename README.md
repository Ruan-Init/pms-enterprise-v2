# 🏢 PMS Enterprise — Sistema de Gestão Profissional

<div align="center">

![PMS Enterprise Banner](https://img.shields.io/badge/PMS-Enterprise-blue?style=for-the-badge&logo=react)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss)
![PrimeReact](https://img.shields.io/badge/PrimeIcons-7-blue?style=for-the-badge)

**Sistema completo de gestão de empresas e funcionários com suporte a múltiplos idiomas e modo escuro.**

🌐 **Demo online:** https://pms-enterprise-v2.vercel.app/

> Os dados do sistema são de demonstração e ficam salvos localmente no navegador — não há backend nem banco de dados.

</div>

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando o Projeto](#-executando-o-projeto)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Módulos do Sistema](#-módulos-do-sistema)
- [Idiomas Suportados](#-idiomas-suportados)
- [Modo Escuro](#-modo-escuro)
- [Personalização](#-personalização)

---

## 🌟 Visão Geral

O **PMS Enterprise** é um sistema de gestão profissional (Project Management System) voltado para o gerenciamento de empresas e funcionários. Desenvolvido com as tecnologias mais modernas do ecossistema React/Next.js, oferece uma interface elegante, responsiva e altamente funcional.

### Capturas de Tela

| Módulo | Descrição |
|--------|-----------|
| **Dashboard** | Painel com KPIs, gráficos de crescimento, atividade recente |
| **Empresas** | CRUD completo com filtros, busca, visualização detalhada |
| **Funcionários** | Gestão completa com status, salário, departamento |
| **Departamentos** | Visualização por empresa com gráficos |
| **Relatórios** | Análises e métricas com múltiplos tipos de gráficos |
| **Configurações** | Tema, idioma, notificações, segurança |

---

## ✅ Funcionalidades

### 📊 Dashboard
- Cartões de estatísticas com variação percentual
- Gráfico de linhas: evolução de empresas e funcionários
- Gráfico de pizza: distribuição por departamento
- Ranking das top empresas por número de funcionários
- Feed de atividade recente do sistema

### 🏢 Gestão de Empresas
- **Criar**, **Editar**, **Visualizar** e **Excluir** empresas
- Campos: nome, setor, e-mail, telefone, website, endereço, fundação, descrição, status, nº de funcionários
- **Busca em tempo real** por nome, setor ou e-mail
- **Filtro por status** (ativa / inativa / todos)
- **Validação de formulário** com mensagens de erro
- Modal de visualização detalhada
- Diálogo de confirmação para exclusão
- Avatar automático com inicial da empresa

### 👥 Gestão de Funcionários
- **Criar**, **Editar**, **Visualizar** e **Excluir** funcionários
- Campos: nome, e-mail, telefone, cargo, departamento, empresa, salário, data de contratação, status
- **Busca** por nome, email, cargo ou departamento
- **Filtro combinado**: status + empresa
- Status: Ativo / Inativo / Em Licença
- Formatação de salário em BRL (R$)
- Avatares com iniciais e cores gradiente automáticas

### 🗂️ Departamentos
- Visualização de departamentos por empresa
- Gráfico de barras por número de funcionários
- Cards com barra de progresso de funcionários ativos
- Filtro por empresa

### 📈 Relatórios
- KPIs: funcionários ativos, taxa de atividade, salário médio, empresas ativas
- Gráfico de área: evolução temporal
- Gráfico de barras horizontal: salário médio por departamento
- Gráfico de pizza: distribuição de status de funcionários
- Barras de progresso: status de empresas

### ⚙️ Configurações
- **Tema**: alternar entre claro e escuro com toggle animado
- **Idioma**: seletor visual com bandeiras (🇧🇷 🇺🇸 🇬🇷)
- **Notificações**: toggles para e-mail, push e relatório semanal
- **Segurança**: formulário de alteração de senha

### 🌐 Sistema de Idiomas (i18n)
- Português Brasileiro 🇧🇷
- Inglês 🇺🇸
- Grego 🇬🇷
- Tradução persistida via `localStorage`
- Carregamento assíncrono dos arquivos de tradução

### 🌙 Modo Escuro
- Alternância instantânea com animação suave
- Preferência persistida via `localStorage`
- CSS variables para transição de cores
- Todos os componentes adaptados (cards, tabelas, modais, gráficos)

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| **Next.js** | 14.x | Framework React com App Router |
| **TypeScript** | 5.x | Tipagem estática |
| **Tailwind CSS** | 3.x | Estilização utilitária |
| **PrimeIcons** | 7.x | Ícones profissionais (via primeicons) |
| **Recharts** | 2.x | Gráficos interativos |
| **clsx** | 2.x | Utilitário para classes condicionais |
| **date-fns** | 3.x | Manipulação de datas |

---

## 📦 Pré-requisitos

Certifique-se de ter instalado:

- **Node.js** — versão **18.x ou superior** ([Download](https://nodejs.org))
- **npm** — versão 9+ (incluído com Node.js) ou **yarn** / **pnpm**

Verifique as versões instaladas:

```bash
node --version   # deve ser >= 18.0.0
npm --version    # deve ser >= 9.0.0
```

---

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/Ruan-Init/pms-enterprise-v2.git
cd pms-enterprise-v2
```

### 2. Instale as dependências

```bash
npm install
```

> ⏳ Isso pode levar alguns minutos na primeira vez, pois o npm irá baixar todas as dependências.

---

## ▶️ Executando o Projeto

### Modo de Desenvolvimento

```bash
npm run dev
```

Acesse: **[http://localhost:3000](http://localhost:3000)**

O servidor de desenvolvimento recarrega automaticamente ao salvar arquivos.

### Build de Produção

```bash
# 1. Gerar build otimizado
npm run build

# 2. Iniciar servidor de produção
npm start
```

### Lint (verificação de código)

```bash
npm run lint
```

---

## 📁 Estrutura do Projeto

```
pms-enterprise/
├── app/                          # App Router do Next.js
│   ├── layout.tsx               # Layout raiz com providers
│   ├── page.tsx                 # Redirect para /dashboard
│   ├── globals.css              # Estilos globais + CSS variables
│   ├── dashboard/
│   │   └── page.tsx             # Painel principal
│   ├── companies/
│   │   └── page.tsx             # Gestão de empresas
│   ├── employees/
│   │   └── page.tsx             # Gestão de funcionários
│   ├── departments/
│   │   └── page.tsx             # Departamentos
│   ├── reports/
│   │   └── page.tsx             # Relatórios e analytics
│   └── settings/
│       └── page.tsx             # Configurações do sistema
│
├── components/                   # Componentes reutilizáveis
│   ├── AppLayout.tsx            # Layout com sidebar
│   ├── Sidebar.tsx              # Navegação lateral
│   ├── Header.tsx               # Cabeçalho com idioma/tema
│   ├── StatCard.tsx             # Cartão de estatística
│   ├── Modal.tsx                # Modal genérico
│   ├── ConfirmDialog.tsx        # Diálogo de confirmação
│   └── StatusBadge.tsx          # Badge de status colorido
│
├── lib/                          # Utilitários e dados
│   ├── data.ts                  # Mock data (empresas, funcionários)
│   ├── i18n.tsx                 # Context e hook de internacionalização
│   └── theme.tsx                # Context e hook de tema
│
├── public/
│   └── locales/                 # Arquivos de tradução
│       ├── pt.json              # Português
│       ├── en.json              # Inglês
│       └── el.json              # Grego
│
├── package.json                  # Dependências do projeto
├── tailwind.config.ts            # Configuração Tailwind
├── tsconfig.json                 # Configuração TypeScript
├── next.config.js                # Configuração Next.js
└── README.md                     # Este arquivo
```

---

## 📦 Módulos do Sistema

### AppLayout
Componente wrapper que engloba o `Sidebar` e o conteúdo principal. Gerencia o estado de colapso da sidebar.

### Sidebar
- Navegação com ícones PrimeIcons
- Suporte a estado colapsado (ícones apenas) e expandido
- Indicador visual da página ativa
- Seção de perfil do usuário

### Header
- Título e subtítulo da página
- Seletor de idioma com bandeiras
- Botão de notificações
- Toggle de modo escuro/claro

### Sistema de i18n
O contexto `I18nContext` expõe:
- `language` — idioma atual (`"pt"`, `"en"`, `"el"`)
- `setLanguage(lang)` — muda o idioma e persiste no localStorage
- `t(key)` — retorna a tradução por chave aninhada (ex: `t("companies.name")`)

Os arquivos de tradução ficam em `/public/locales/*.json` e são carregados dinamicamente.

### Sistema de Tema
O contexto `ThemeContext` expõe:
- `theme` — `"light"` ou `"dark"`
- `toggleTheme()` — alterna o tema, aplica a classe `dark` no `<html>` e persiste no localStorage

---

## 🌐 Idiomas Suportados

| Código | Idioma | Bandeira |
|--------|--------|----------|
| `pt` | Português (Brasil) | 🇧🇷 |
| `en` | English (US) | 🇺🇸 |
| `el` | Ελληνικά (Grego) | 🇬🇷 |

Para adicionar um novo idioma:
1. Crie `/public/locales/XX.json` seguindo a estrutura dos arquivos existentes
2. Adicione a opção em `Header.tsx` e `app/settings/page.tsx`
3. Adicione o tipo em `lib/i18n.tsx`

---

## 🌙 Modo Escuro

O modo escuro usa **CSS Custom Properties (variáveis CSS)** para garantir transições suaves entre temas:

```css
:root {
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  --text-primary: #0f172a;
  /* ... */
}

.dark {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --text-primary: #f1f5f9;
  /* ... */
}
```

Todos os componentes usam `style={{ color: "var(--text-primary)" }}` em vez de classes Tailwind fixas para respeitar o tema atual.

---

## 🎨 Personalização

### Cores

Edite `tailwind.config.ts` para mudar a paleta principal:

```ts
theme: {
  extend: {
    colors: {
      primary: { /* suas cores */ }
    }
  }
}
```

### Dados Mock

Para substituir pelos dados reais, edite `lib/data.ts`. Os arrays `mockCompanies` e `mockEmployees` são o ponto de entrada dos dados.

Para integrar com uma API real, substitua o estado inicial de cada página por uma chamada `fetch` ou `axios` utilizando `useEffect`.

### Ícones

Todos os ícones usam a biblioteca **PrimeIcons**. A lista completa está em:
[https://primereact.org/icons](https://primereact.org/icons)

Use com: `<i className="pi pi-nome-do-icone" />`

---

## 📝 Notas de Desenvolvimento

- O projeto usa **dados mock** em memória (não persistidos entre reloads)
- Para persistência real, integre com um backend ou use `localStorage`
- O sistema é **totalmente client-side** (sem SSR necessário para as páginas de gestão)
- Todos os componentes são **responsivos** e funcionam em mobile, tablet e desktop

---

## 📄 Licença

Este projeto foi desenvolvido para fins profissionais e educacionais.

---

<div align="center">
  Desenvolvido com ❤️ usando <strong>Next.js</strong>, <strong>Tailwind CSS</strong> e <strong>PrimeIcons</strong>
</div>

---

## 🆕 Atualização v2.0 — Melhorias

### ✅ Responsividade Total
- **Mobile**: Sidebar deslizante com overlay, cards em vez de tabelas, toolbar adaptável
- **Tablet**: Layout híbrido automático
- **Desktop**: Sidebar colapsável, tabelas completas, grid multi-coluna

### ✅ CRUD 100% Funcional
- Store global (`lib/store.tsx`) compartilhado entre todas as páginas via React Context
- Criar, editar, visualizar e excluir **empresas** e **funcionários** em tempo real
- Excluir uma empresa também remove seus funcionários automaticamente
- Paginação em todas as tabelas (8 itens por página)
- Filtros combinados e busca em tempo real

### ✅ Sistema de Cores Dinâmico
- **8 cores de destaque**: Azul, Roxo, Verde, Rosa, Laranja, Ciano, Índigo, Teal
- Mudança instantânea via CSS Custom Properties (`--accent`, `--accent-gradient`, etc.)
- Preview ao vivo na página de configurações
- Cor persistida via `localStorage`

### ✅ Toast Notifications
- Feedback visual para todas as ações CRUD
- Toasts de sucesso (verde) e erro (vermelho)
- Auto-dismiss após 3 segundos

### ✅ Outras melhorias
- Botão de idioma compacto no header (flags + código)
- Departamentos calculados dinamicamente dos dados reais
- Relatórios com dados ao vivo do store
- Formulário de senha com validação
