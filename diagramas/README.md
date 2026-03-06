# Diagramas C4-PlantUML
Este diretório contém os diagramas da solução de modelagem automática de ameaças STRIDE a partir de imagem de diagrama de arquitetura.

## O que cada diagrama cobre

- `c1-contexto-solucao.puml`: atores e sistemas externos.
- `c2-containers-solucao.puml`: separação frontend/backend e integrações.
- `c3-componentes-backend.puml`: pipeline técnico de extração, normalização e STRIDE.
- `c3-componentes-frontend.puml`: fluxo de UI, ação de análise e persistência local.
- `c4-dinamico-fluxo-analise.puml`: sequência operacional da análise de imagem.

## Renderização (opcional)

ALT + D -> preview

Exemplo com PlantUML local:

```bash
plantuml diagramas/*.puml
```

Se usar extensão PlantUML no VS Code, basta abrir o arquivo `.puml` e usar a opção de preview/export.

# Referências
https://github.com/plantuml-stdlib/C4-PlantUML