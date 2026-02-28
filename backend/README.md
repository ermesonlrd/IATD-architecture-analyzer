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
ollama pull qwen2.5vl:3b
ollama pull qwen2.5vl:7b
```

Ver [MODELOS.md](MODELOS.md) para detalhes dos modelos disponíveis.

## Rondando aplicação
```bash
uv run uvicorn app.main:app --reload --port 8080
```

Acesse a documentação interativa em http://localhost:8080/docs

## Estrutura do Projeto

```
architecture-analyzer/backend/
├── .env
├── .env.template
├── .git/
├── .gitignore
├── .python-version
├── .venv/
├── app/
│   ├── api/                        # Roteamento e endpoints da API
│   │   └── v1/                     # Versão 1 da API
│   │       ├── endpoints/
│   │       │   ├── health.py
│   │       │   └── system_analyzer.py
│   │       └── router.py
│   ├── config.py                  # Configurações e variáveis de ambiente
│   ├── llm/                       # Integração com modelos de linguagem
│   │   ├── client.py              # Cliente para comunicação com a API da OpenAI
│   │   └── prompts.py             # Prompts para extração de arquitetura e análise STRIDE
│   ├── main.py                    # Aplicação FastAPI principal
│   ├── schemas.py                 # Modelos Pydantic para validação de dados
│   ├── services/                  # Lógica de análise e processamento  (normalização, STRIDE, visão)
│   │   ├── normalization/
│   │   │   └── normalizer.py
│   │   ├── stride/
│   │   │   └── analyzer.py
│   │   └── vision/
│   │       └── extractor.py       # Lógica de extração de arquitetura a partir de imagens
│   └── utils/                     # Helpers utilitários
│       ├── format.py
│       └── upload_files.py
├── images/                        # Imagens de exemplo para extração de arquitetura
│   ├── arquitetura1.png
│   └── arquitetura2.png
├── MODELOS.md
├── pyproject.toml                 # Configurações do projeto e dependências
├── README.md
├── TESTES_COMPARACAO.md
├── tmp/
└── uv.lock
```

# Referências
- https://github.com/yacwagh/arrows
- https://developers.openai.com/api/docs/guides/structured-outputs