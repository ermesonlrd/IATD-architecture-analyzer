# Analizador de arquitetura

API Backend responsável pela extração da arquitetura a partir de uma imagem e pela análise de ameaças utilizando a metodologia STRIDE.

## Versões

- Python 3.12
- FastAPI 0.128.5 - API Framework.
- Pythantic 2.12 - Validação de dados.
- Uvicorn 0.40.0 - Servidor ASGI.
- OpenAI 2.17.0 - Biblioteca para integração com a API da OpenAI.

## Instalação do UV

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Para atualização:
```bash
uv self update
```

## Instalando as dependências do projeto

Histórico de comandos executados (não precisa executar novamente, basta o uv sync)
```bash
# uv add fastapi
# uv add openai
# uv add uvicorn[standard]
# uv add pydantic-settings
# uv add python-multipart
```

Instalando todas as dependências.
```bash
uv sync
```
## Configuração necessária
Copie o arquivo de template para criar o arquivo de configuração local:
```bash
cp .env.template .env
```
Preencha as chaves de API e modelo conforme necessário.

### Ollama
Apenas se for rodar um modelo localmente com Ollama.
```bash
ollama list
ollama pull llava:7b
```

Ver [MODELOS.md](MODELOS.md) para detalhes dos modelos disponíveis.

## Rondando aplicação
```bash
uv run uvicorn app.main:app --reload --port 8080
```

Acesse a documentação interativa em http://localhost:8080/docs

# Referências
- https://github.com/yacwagh/arrows
- https://developers.openai.com/api/docs/guides/structured-outputs