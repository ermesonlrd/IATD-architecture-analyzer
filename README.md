# Analizador de arquitetura

análise de ameaças de arquitetura de software utilizando a metodologia STRIDE.

## Versões

backend desenvolvido utilizando as seguintes versões de software:
- Python 3.12
- FastAPI 0.128.5 - API Framework.
- Pythantic 2.12 - Validação de dados.
- Uvicorn 0.40.0 - Servidor ASGI.
- OpenAI 2.17.0 - Biblioteca para integração com a API da OpenAI.

## Instalação
### Instalação do UV

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Instalação do mise
```bash
curl https://mise.run | sh
```
> mise-en-place é uma ferramenta de gerenciamento de ambiente de desenvolvimento. Permite criar ambientes isolados para projetos, garantindo que as dependências e configurações sejam gerenciadas de forma eficiente.

### Instalando as dependências do projeto
```bash
mise trust
mise run install
```

## Rodando backend e frontend
```bash
mise run dev
```