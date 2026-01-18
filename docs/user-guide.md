# Guia do Usuário - Sistema de Controle Financeiro

Bem-vindo ao Sistema de Controle Financeiro, uma ferramenta poderosa e intuitiva para gerenciar seus gastos anuais.

## Índice

1. [Visão Geral](#visão-geral)
2. [Planilha de Despesas](#planilha-de-despesas)
    - [Navegação](#navegação)
    - [Edição de Células](#edição-de-células)
    - [Seleção e Operações em Lote](#seleção-e-operações-em-lote)
3. [Painel de Fórmulas](#painel-de-fórmulas)
4. [Analytics e Relatórios](#analytics-e-relatórios)
5. [Auditoria e Histórico](#auditoria-e-histórico)
6. [Importação e Exportação](#importação-e-exportação)

---

## Visão Geral

O sistema é dividido em três módulos principais, acessíveis pelo menu superior:
- **Planilha**: Onde ocorre a entrada e manipulação de dados.
- **Analytics**: Visualização gráfica e indicadores de desempenho.
- **Auditoria**: Rastreamento de alterações e segurança.

---

## Planilha de Despesas

A planilha é a área central do sistema, projetada para funcionar de forma semelhante ao Excel.

### Navegação
- Use as **Setas do Teclado** (↑ ↓ ← →) para se mover entre as células.
- Pressione **Tab** para ir para a próxima célula à direita.

### Edição de Células
1. **Clique Duplo** em qualquer célula (valor ou nome da despesa) para ativar o modo de edição.
2. Digite o novo valor.
3. Pressione **Enter** para salvar ou **Esc** para cancelar.
4. **Auto-save**: Todas as alterações são salvas automaticamente após uma breve pausa na digitação. Células modificadas recentemente ficam com fundo amarelo.

### Seleção e Operações em Lote
- **Seleção Única**: Clique em uma célula.
- **Seleção Múltipla**: Segure **Ctrl** e clique em várias células dispersas.
- **Seleção de Intervalo**: Clique na primeira célula, segure **Shift** e clique na última célula para selecionar todo o bloco entre elas.
- **Seleção de Linha/Coluna**: (Em breve)

---

## Painel de Fórmulas

Localizado na lateral direita da tela de Planilha, este painel permite aplicar cálculos matemáticos a múltiplas células de uma só vez.

**Passo a Passo:**
1. Selecione as células desejadas na planilha (usando Ctrl ou Shift).
2. No painel de fórmulas, escolha a operação:
   - **Multiplicar (×)**: Multiplica os valores selecionados. Ex: Aumentar 10% -> Multiplicar por 1.10.
   - **Dividir (÷)**: Divide os valores.
   - **Somar (+)**: Adiciona um valor fixo.
   - **Subtrair (-)**: Subtrai um valor fixo.
   - **Percentual (%)**: Aplica uma porcentagem ao valor atual.
3. Digite o valor da operação.
4. Clique em **Pré-visualizar** para ver como ficarão os valores.
5. Clique em **Aplicar Fórmulas** para confirmar.

---

## Analytics e Relatórios

Acesse através do menu "Analytics".

- **Cards de Resumo**: Visualize rapidamente o Total Anual, Média Mensal, e os meses de maior e menor gasto.
- **Evolução Mensal**: Gráfico de linha que mostra a tendência dos gastos ao longo do ano. Passe o mouse para ver valores exatos.
- **Top Despesas**: Gráfico de barras com as 10 maiores despesas anuais, ordenadas da maior para a menor.

---

## Auditoria e Histórico

Acesse através do menu "Auditoria". Ideal para corrigir erros e rastrear mudanças.

1. Selecione uma despesa na lista à esquerda.
2. À direita, aparecerá uma **Linha do Tempo** com todas as alterações feitas naquela despesa.
3. Cada registro mostra:
   - Data e Hora da alteração.
   - Campo alterado (ex: "Janeiro").
   - Valor Anterior (em vermelho) e Novo Valor (em verde).
4. **Reverter**: Clique no botão "Reverter" ao lado de um registro para desfazer aquela alteração específica e voltar ao valor anterior.

---

## Importação e Exportação

Localizado no topo da página "Planilha".

- **Exportar CSV**: Baixa uma cópia completa de todos os dados atuais em formato CSV. Recomendado fazer backups regulares.
- **Importar CSV**: Permite carregar um arquivo CSV para o sistema.
  - O arquivo deve seguir o padrão de colunas do sistema.
  - Idealmente, exporte um modelo primeiro para ver a estrutura correta.
