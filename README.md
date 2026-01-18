# Frontend do Sistema de Controle Financeiro

Uma interface web moderna e funcional estilo Excel para gerenciamento financeiro, construída com Next.js, TypeScript e Tailwind CSS.

## 🚀 Funcionalidades

### 📊 Planilha Interativa
- **Grade Estilo Excel**: Edição inline de células com navegação por teclado (setas).
- **Seleção Múltipla**: Suporte a seleção por clique, Ctrl+Clique e Shift+Clique (Range).
- **Auto-save**: Salvamento automático das alterações com feedback visual.
- **Cálculos Automáticos**: Coluna de total anual atualizada em tempo real.

### 🧮 Motor de Fórmulas
- **Operações em Lote**: Aplique operações matemáticas (+, -, *, /, %) em células selecionadas.
- **Painel Dedicado**: Interface lateral para seleção de operações e valores.
- **Preview**: Visualize o resultado antes de aplicar.

### 📈 Dashboard de Analytics
- **Visualização de Dados**: Gráficos de evolução mensal e top despesas (Recharts).
- **Indicadores Chave**: Cards com total anual, média mensal, e meses de maior/menor gasto.
- **Tendências**: Análise de variação de gastos.

### 🕒 Auditoria e Histórico
- **Timeline de Alterações**: Rastreamento completo de mudanças em cada despesa.
- **Reversão**: Capacidade de desfazer alterações específicas (Undo).
- **Comparação**: Visualização clara de "antes e depois".

### 📥 Importação e Exportação
- **CSV**: Importação de dados em massa e exportação para backup.
- **Validação**: Verificação básica de formato.

## 🛠️ Tecnologias Utilizadas

- **Core**: Next.js 16 (App Router), React 19, TypeScript
- **Estilização**: Tailwind CSS, Lucide React (Ícones)
- **Gerenciamento de Estado**: 
  - `Zustand` (Estado UI global)
  - `TanStack Query` (Estado do servidor e cache)
- **Tabelas Complexas**: `TanStack Table v8`
- **Gráficos**: `Recharts`
- **Utilitários**: `date-fns` (Datas), `papaparse` (CSV)

## 📦 Instalação e Execução

1. **Pré-requisitos**:
   - Node.js 18+ instalado.
   - Backend FastAPI rodando em `http://127.0.0.1:8000` (ou configure `NEXT_PUBLIC_API_URL`).

2. **Instalar Dependências**:
   ```bash
   npm install
   ```

3. **Rodar em Desenvolvimento**:
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000` no seu navegador.

4. **Build de Produção**:
   ```bash
   npm run build
   npm start
   ```

## 📂 Estrutura do Projeto

```
/app              # Páginas e Layout (App Router)
  /spreadsheet    # Página da Planilha
  /analytics      # Página de Dashboard
  /audit          # Página de Auditoria
/components       # Componentes React
  /spreadsheet    # Tabela e Células
  /formulas       # Painel de Fórmulas
  /analytics      # Gráficos e Cards
  /audit          # Timeline e Histórico
  /ui             # Componentes Base (Toast, Dialog, etc)
/hooks            # Custom Hooks (React Query)
/services         # Camada de API
/stores           # Stores Zustand
/types            # Definições TypeScript
```

## ⌨️ Atalhos de Teclado

- **Setas**: Navegar entre células.
- **Enter**: Editar célula / Salvar edição.
- **Esc**: Cancelar edição.
- **Shift + Clique**: Seleção de área (Range).
- **Ctrl + Clique**: Seleção alternada.
