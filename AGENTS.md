# AGENTS.md — Frontend (agenda-feita/web)

Guia para agentes e pessoas que trabalham neste frontend. Seções marcadas com **[A DEFINIR]** ainda precisam de decisão.

## Stack

- **Framework:** TanStack Start (SSR) + TanStack Router (rotas baseadas em arquivos)
- **Dados no cliente:** TanStack Query, integrado ao SSR via `@tanstack/react-router-ssr-query`
- **UI:** Mantine 9 (core, hooks, modals, notifications) + Tailwind CSS 4 (plugin do Vite)
- **Base:** React 19, TypeScript, Vite
- **Lint/format:** Biome
- **Type check:** `tsc` (strict)
- **Git hooks:** lefthook (`lefthook.yml`)
- **Gerenciador de pacotes:** npm (`package-lock.json`)

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento na porta 3000 |
| `npm run build` | Build de produção (também gera as rotas) |
| `npm run preview` | Preview do build |
| `npm run check` | Biome: lint + format + imports (somente leitura) |
| `npm run lint` / `npm run format` | Apenas lint / apenas format |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run verify` | `check` + `typecheck` |

Rode `npm run verify` antes de concluir qualquer mudança.

### Hook de pre-push

O lefthook roda `check` e `typecheck` em paralelo antes de todo `git push`. O hook é instalado automaticamente pelo script `prepare` no `npm install`. Não use `--no-verify` para contornar falhas: corrija o problema.

## Decisões de arquitetura

### Imports
- Use o alias `#/*` (mapeado para `./src/*`) em vez de caminhos relativos longos.

### Roteamento
- Rotas são baseadas em arquivos (TanStack Router). Não edite o arquivo de rotas gerado (`routeTree.gen.ts`) à mão.

### Estilo e UI
- **[A DEFINIR]** Divisão de responsabilidade entre Mantine e Tailwind (ex.: Mantine para componentes, Tailwind para layout e espaçamento).
- **[A DEFINIR]** Tema: onde ficam os tokens (cores, fontes) e se a fonte da verdade é o tema do Mantine ou o Tailwind.

### Dados e estado
- Dados do servidor passam pelo TanStack Query.
- **[A DEFINIR]** Uso de loaders do Router vs. `useQuery`; onde ficam as query keys e os hooks de API.
- **[A DEFINIR]** Estado global do cliente (se necessário) e quando usar estado local.

### Estrutura de pastas
- **[A DEFINIR]** Organização de `src/` (por feature ou por tipo), onde ficam componentes compartilhados, hooks, cliente de API e tipos.

### Backend / API
- **[A DEFINIR]** Como o frontend fala com a API (server functions do Start ou API externa), autenticação e tratamento de erros.

## Convenções de código

- Formatação e lint seguem o Biome; não adicione ESLint ou Prettier.
- **[A DEFINIR]** Nomes de arquivos e componentes, política de testes.

## Para agentes

- Leia o código existente antes de criar abstrações novas e siga os padrões já usados.
- Não adicione dependências sem alinhar.
- Mantenha mudanças pequenas e focadas.
