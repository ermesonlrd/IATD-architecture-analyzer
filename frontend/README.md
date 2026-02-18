## Instalação

Instalação do mise (caso não instalado):
```bash
curl https://mise.run | sh
```
> mise-en-place é uma ferramenta de gerenciamento de ambiente de desenvolvimento. Permite criar ambientes isolados para projetos, garantindo que as dependências e configurações sejam gerenciadas de forma eficiente.

### Instalando as dependências do projeto

Histórico de comandos executados (não precisa executar novamente, basta mise install & pnpm install):
```bash
# mise use node@24
# mise use pnpm
# npx create-next-app@latest
# cd frontend
# pnpm install react-bootstrap bootstrap
# pnpm install react-markdown
```

Instalando todas as dependências.
```bash
mise install
pnpm install
```

### Rodando o projeto

```bash
pnpm next dev
pnpm run dev
```