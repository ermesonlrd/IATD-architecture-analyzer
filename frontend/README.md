# Frontend - Architecture Analyzer

Aplicação web responsável por enviar arquivos para análise de ameaças (STRIDE), exibir os resultados e permitir o gerenciamento de análises salvas localmente.

## Componentes principais utilizados

- Next.js (`16.1.6`): framework principal do frontend, com App Router e Server Actions.
- React (`19.2.3`): base de componentes e gerenciamento de estado da interface.
- Bootstrap (`5.3.8`) + React-Bootstrap (`2.10.10`): sistema de layout e componentes visuais.

Dependências complementares:

- `react-markdown`: renderização de conteúdo markdown dos relatórios.
- `react-icons`: ícones na interface.

## Resumo de funcionamento

1. O usuário envia um arquivo pela tela de análise.
2. A ação `analyzeFileAction` processa o envio e retorna o resultado da análise.
3. O resultado é exibido no componente `AnalysisResultDisplay`.
4. A análise é salva no `localStorage` via hook `useJsonStorage`.
5. Na lista de arquivos, o usuário pode:
	- reabrir uma análise salva;
	- baixar o JSON da análise;
	- remover itens individuais;
	- limpar todos os arquivos salvos.

![Componentes do frontend](../diagramas/C3_Componentes_Frontend.svg "Componentes do frontend")

## Instalação

Instalação do `mise` (caso não esteja instalado):

```bash
curl https://mise.run | sh
```

> `mise` é uma ferramenta de gerenciamento de ambiente de desenvolvimento, usada aqui para padronizar versões de runtime e ferramentas.

### Instalando dependências

```bash
mise install
pnpm install
```

## Executando em desenvolvimento

```bash
pnpm run dev
```

## Build de produção

```bash
pnpm run build
pnpm run start
```