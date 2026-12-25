# Finance App

Aplicação web de controle financeiro pessoal, desenvolvida durante o curso Full Stack. Permite registrar receitas e despesas, organizá-las por categorias e subcategorias, acompanhar limites mensais, visualizar dashboards e relatórios e exportar os dados em Excel ou CSV.

**Aplicação publicada:** https://seusaldo.pages.dev

**Versão atual:** v0.7.0

## Funcionalidades

### Acesso
- Cadastro com nome e sobrenome, login por e-mail e senha
- Recuperação de senha por e-mail, com tela para definir a nova senha
- Rotas privadas: dashboard, relatórios, exportações e configurações exigem login

### Dashboard
- Saldo total, com opção de ocultar os valores
- Gráfico de despesas por categoria principal e gráfico de despesas por subcategoria
- Gráfico de receitas e despesas por mês, com seletor de ano
- Tabela de despesas por subcategoria (geral ou por mês) com **limites mensais** e barra de progresso: verde, amarela a partir de 70% e vermelha a partir de 100% do limite

### Transações
- Cadastro de receitas e despesas, com valor mascarado em reais, data, descrição, categoria e subcategoria
- **Despesas parceladas**: o valor é dividido em centavos e cada parcela vira um lançamento com data mensal
- Marcação de compras realizadas no cartão de crédito
- Histórico com filtro por tipo (todas, receitas ou despesas), visão geral ou por mês, saldo mensal e exclusão

### Relatórios
- Períodos de 30 dias, 90 dias, 1 ano ou personalizado
- Resumo de receitas, despesas e saldo do período
- Destaque da subcategoria de maior gasto no mês atual
- Ranking das 5 maiores subcategorias de despesa
- Evolução das despesas por subcategoria, agrupada automaticamente por dia, semana ou mês conforme o tamanho do período

### Exportações
- Exportação em **Excel (.xlsx)** e **CSV**
- Período mensal ou anual e filtro por tipo de transação

### Configurações
- Dados pessoais (nome, sobrenome e e-mail) e troca de senha
- Gerenciamento de categorias de receita, categorias de despesa e subcategorias: adicionar, renomear e remover, com confirmação antes de remover

### Contato
- Formulário de contato que envia e-mail por uma Edge Function do Supabase

## Tecnologias

| Área | Tecnologias |
|---|---|
| Interface | React 19, TypeScript, Vite, Tailwind CSS 4 |
| Navegação | React Router 7 |
| Gráficos | Recharts |
| Ícones e notificações | lucide-react, Sonner |
| Exportação | ExcelJS |
| Backend | Supabase (autenticação, banco PostgreSQL e Edge Functions) |
| E-mail | Resend |
| Hospedagem | Cloudflare Pages |

## Decisões técnicas

- **Isolamento de dados no banco.** As consultas do app não filtram por usuário: quem garante que cada pessoa veja apenas os próprios dados são as políticas de Row Level Security do PostgreSQL (`auth.uid() = user_id`).
- **Parcelamento em centavos.** O total é dividido em centavos e a sobra da divisão é somada à primeira parcela, para que a soma das parcelas seja sempre igual ao valor da compra.
- **Remoção lógica de categorias.** Remover uma categoria apenas a desativa, preservando o histórico. Criar uma categoria com o mesmo nome a reativa.
- **Cálculos no navegador.** Saldo, gráficos e relatórios são calculados no cliente a partir das transações do usuário.
- **Formulário de contato com validação no servidor.** A Edge Function valida os campos, limita o tamanho, escapa o HTML da mensagem e descarta envios de robôs com um campo isca (honeypot). O destinatário e a chave do serviço de e-mail ficam em secrets do Supabase, e não no código.

## Segurança

- Row Level Security ativo nas tabelas do app
- Chaves e destinatário de e-mail armazenados como secrets do Supabase
- O arquivo `.env` não é versionado
- Limites de tamanho dos campos de contato também aplicados no banco de dados
- Dependências auditadas com `npm audit`

## Como executar localmente

Pré-requisitos: Node.js e um projeto no Supabase.

```bash
git clone https://github.com/lucasbd/finance-app
cd finance-app
npm install
```

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=url-do-seu-projeto
VITE_SUPABASE_ANON_KEY=chave-anon-do-seu-projeto
```

Scripts disponíveis:

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run lint` | Executa o ESLint |
| `npm run preview` | Visualiza a versão de produção localmente |

O formulário de contato usa a Edge Function `send-contact-email`, que precisa dos secrets `RESEND_API_KEY` e `CONTACT_TO_EMAIL` configurados no projeto Supabase.

## Banco de dados

O esquema (tabelas e políticas de RLS) é configurado diretamente no Supabase e ainda não está versionado neste repositório. As tabelas usadas pelo app são `transactions`, `categories`, `category_limits` e `contact_messages`.

## Autor

Lucas Oliveira

- Portfólio: https://lucasbd.pages.dev
- GitHub: https://github.com/lucasbd
