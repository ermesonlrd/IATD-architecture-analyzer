# Analisador de arquitetura

API Backend responsável pela extração da arquitetura a partir de uma imagem e pela análise de ameaças utilizando a metodologia STRIDE.

## Resumo do funcionamento da aplicação

O backend recebe um arquivo (imagem de arquitetura ou JSON), normaliza a estrutura arquitetural em um modelo único e executa uma análise de ameaças baseada em STRIDE via LLM.

Ao final, a API retorna um objeto com:

- metadados do arquivo enviado;
- arquitetura normalizada;
- relatório técnico de threat modeling;
- tabela de ameaças priorizável (incluindo versão traduzida para pt-BR, quando disponível);
- tempo de execução das etapas principais.

## Versões

- Python 3.12
- FastAPI 0.128.5 - API Framework.
- Pydantic 2.12 - Validação de dados.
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

## Rodando aplicação
```bash
uv run uvicorn app.main:app --reload --port 8080
```

Acesse a documentação interativa em http://localhost:8080/docs

## Fluxo de processamento da aplicação

### 1) Entrada (endpoints)

- `POST /api/v1/analyze-image`
	- recebe imagem;
	- extrai arquitetura via modelo de visão;
	- normaliza os dados;
	- executa threat modeling STRIDE;
	- retorna resposta consolidada.

- `POST /api/v1/analyze-json`
	- recebe JSON de arquitetura;
	- valida e normaliza `architecture`;
	- executa threat modeling STRIDE;
	- retorna resposta consolidada.

### 2) Extração e normalização

- `app/services/vision/extractor.py`
	- chama `call_vision_model(...)` com prompts de extração;
	- converte a resposta em JSON;
	- registra `executionTime` da extração.

- `app/services/normalization/normalizer.py`
	- transforma a saída em `ArchitectureModel` (Pydantic), garantindo estrutura consistente.

### 3) Threat modeling STRIDE

- `app/services/stride/analyzer.py`
	- chama `call_text_model(...)` com prompts de análise de ameaças;
	- injeta a arquitetura normalizada no prompt de usuário;
	- valida retorno em JSON;
	- registra `executionTime` da análise.

### 4) Montagem da resposta

- `app/api/v1/endpoints/system_analyzer.py`
	- usa `build_response(...)` para padronizar saída (`AnalysisResponse`);
	- inclui metadados, arquitetura, relatórios e tempos de execução.

## Destaque especial: prompts em `app/llm/prompts.py`

Os prompts são o núcleo do comportamento da análise e definem formato, profundidade e consistência da saída.

### Prompt de extração de arquitetura (visão)

- `SYSTEM_ANALYZER_PROMPT`
	- instrui o modelo a identificar: componentes, fluxos de dados, fronteiras de confiança e ativos;
	- exige classificação de confiança por componente (`untrusted`, `edge`, `dmz`, `internal`, `restricted`, `external-service`);
	- força saída em JSON com estrutura esperada;
	- reforça regras de qualidade (IDs significativos, descrição específica, sem texto extra).

- `USER_ANALYZER_PROMPT`
	- aciona a tarefa com foco em extração de elementos arquiteturais da imagem.

### Prompt de threat modeling STRIDE (texto)

- `SYSTEM_THREAT_MODELING_PROMPT`
	- define o papel do modelo como especialista em segurança e arquitetura;
	- exige análise STRIDE completa sobre componentes, fluxos, armazenamentos e trust boundaries;
	- pede cenários de ataque plausíveis, avaliação de impacto (CIA) e mitigação técnica acionável;
	- determina dois relatórios: narrativo técnico e tabela priorizável de ameaças.

- `USER_THREAT_MODELING_PROMPT`
	- impõe saída como JSON único e válido;
	- define schema obrigatório com `threatModelingReport`, `strideThreatReport` e versões traduzidas (`pt-BR`);
	- injeta o conteúdo arquitetural via `{{ARCHITECTURE_JSON_CONTENT}}`;
	- estabelece regras críticas de consistência (IDs preservados, arrays estruturados, sem markdown wrapper).

Em resumo, `prompts.py` é responsável por transformar a execução do LLM em um contrato previsível de entrada/saída, reduzindo ambiguidade e facilitando consumo no frontend.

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

![Componentes do backend](../diagramas/C3_Componentes_Backend.svg "Componentes do backend")

# Referências
- https://github.com/yacwagh/arrows
- https://developers.openai.com/api/docs/guides/structured-outputs