# Finance App

Aplicação web de controle financeiro pessoal, desenvolvida como projeto de prática do curso Full Stack. Permite registrar receitas e despesas, organizá-las por categorias e subcategorias, acompanhar limites mensais, visualizar dashboards e relatórios e exportar os dados em Excel ou CSV.

> **Projeto de portfólio.** Não insira dados financeiros reais ao testar a aplicação. Você pode excluir a sua conta a qualquer momento em Configurações.

**Aplicação publicada:** https://seusaldo.pages.dev

**Versão atual:** v0.8.0

## Sobre o projeto

O ponto de partida foi um design criado no Lovable. A partir dele, o código foi revisado e evoluído: correções de cálculo e de datas, categorias padrão no primeiro acesso, exclusão da própria conta, função de contato com validação no servidor e uma auditoria de segurança antes da publicação do código.

## Funcionalidades

### Acesso e conta
- Cadastro com nome e sobrenome e confirmação por e-mail, login por e-mail e senha
- Recuperação de senha por e-mail, com tela para definir a nova senha
- Rotas privadas: dashboard, relatórios, exportações e configurações exigem login
- Categorias padrão criadas automaticamente no primeiro acesso
- Exclusão da própria conta, em Configurações, com confirmação digitada

### Dashboard
- Saldo total, com opção de ocultar os valores
- Gráficos de despesas por categoria principal e por subcategoria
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
- Ranking das 5 maiores subcategorias de despesa, com média e total
- Evolução das despesas por subcategoria, agrupada automaticamente por dia, semana ou mês conforme o tamanho do período

### Exportações
- Exportação em **Excel (.xlsx)** e **CSV**
- Período mensal ou anual e filtro por tipo de transação

### Configurações
- Aba **Usuário**: dados pessoais, troca de senha e exclusão da conta
- Aba **Sistema**: categorias de receita, categorias de despesa e subcategorias. Renomear altera só o nome exibido, e transações, limites e relatórios continuam ligados à categoria. Remover pede confirmação e não apaga as transações já registradas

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
- **Datas como texto.** As datas são tratadas pelos números do formato `AAAA-MM-DD`, sem criar objetos `Date` a partir do texto, para que o fuso horário nunca desloque o dia. A soma de meses também respeita o último dia do mês (31/01 mais um mês resulta em 28/02).
- **Parcelamento em centavos.** O total é dividido em centavos e a sobra da divisão é somada à primeira parcela, para que a soma das parcelas seja sempre igual ao valor da compra.
- **Código fixo e nome editável nas categorias.** Cada categoria tem um código interno que nunca muda, e é ele que as transações e os limites guardam. Renomear altera só o nome exibido, por isso o histórico não se perde. Remover apenas desativa a categoria, e criar outra com o mesmo nome a reativa.
- **Exclusão de conta no servidor.** A Edge Function `delete-account` descobre o usuário pelo token da sessão, e nunca por um dado enviado na requisição. As chaves estrangeiras com `ON DELETE CASCADE` removem transações, categorias e limites junto com a conta.
- **Cálculos no navegador.** Saldo, gráficos e relatórios são calculados no cliente a partir das transações do usuário.

## Segurança

- Row Level Security ativo nas tabelas do app
- Chaves e destinatário de e-mail armazenados como secrets do Supabase, e não no código
- O arquivo `.env` não é versionado
- Função de contato com validação dos campos, limite de tamanho, escape de HTML e campo isca (honeypot) contra robôs
- Limites de tamanho dos campos de contato também aplicados no banco de dados
- Histórico do repositório auditado antes da publicação, sem chaves, tokens ou senhas
- Dependências auditadas com `npm audit`, sem vulnerabilidades conhecidas na data da auditoria

## Limitações conhecidas

- Não há testes automatizados.
- Os e-mails de autenticação usam o serviço padrão do Supabase, que tem limite de envio. Para uso em maior escala, seria necessário configurar um SMTP próprio.
- O ESLint ainda aponta pendências, como regras de React Hooks e uso de `any`.
- As transações são carregadas de uma vez e os cálculos são feitos no navegador. O limite de linhas da API do Supabase (configurado em 5.000) pode afetar contas com histórico muito grande.
- O esquema do banco (tabelas e políticas de RLS) ainda não está versionado neste repositório.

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
VITE_SUPABASE_ANON_KEY=chave-publicavel-do-seu-projeto
```

Scripts disponíveis:

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run lint` | Executa o ESLint |
| `npm run preview` | Visualiza a versão de produção localmente |

## Edge Functions

As funções ficam em `supabase/functions`:

| Função | O que faz | Configuração |
|---|---|---|
| `send-contact-email` | Valida o formulário de contato e envia o e-mail pelo Resend | Secrets `RESEND_API_KEY` e `CONTACT_TO_EMAIL` |
| `delete-account` | Exclui a conta do usuário autenticado | Usa as variáveis que o próprio Supabase injeta na função |

## Banco de dados

As tabelas usadas pelo app são `transactions`, `categories`, `category_limits` e `contact_messages`. Para executar o projeto com um Supabase próprio, é preciso criar essas tabelas e as políticas de RLS manualmente, porque o esquema ainda não está versionado aqui.

## Autor

Lucas Oliveira

- Portfólio: https://lucasbd.pages.dev
- GitHub: https://github.com/lucasbd
