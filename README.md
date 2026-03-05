# Analisador de Arquitetura

Aplicação completa (backend + frontend) para análise de ameaças em arquitetura de software usando a metodologia STRIDE.

---

## Visão geral

O projeto permite:

- enviar uma imagem de arquitetura ou um JSON de arquitetura;
- extrair e normalizar elementos arquiteturais;
- executar threat modeling STRIDE com apoio de LLM;
- exibir relatório técnico e tabela de ameaças no frontend;
- salvar análises no navegador para reabertura e download posterior.

---

## Stack principal

### Backend

- Python 3.12
- FastAPI 0.128.5
- Pydantic 2.12
- Uvicorn 0.40.0
- OpenAI 2.17.0

### Frontend

- Next.js 16.1.6
- React 19.2.3
- Bootstrap 5.3.8
- React-Bootstrap 2.10.10

Dependências complementares do frontend:

- `react-markdown`
- `react-icons`

---

## Instalação

### 1) Pré-requisitos

Instalar `uv`:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Instalar `mise`:

```bash
curl https://mise.run | sh
```

### 2) Confiar e instalar dependências

```bash
mise trust
mise run install
```

Esse comando executa:

- backend: `uv sync`
- frontend: `mise install && pnpm install`

### 3) Configuração do backend

No diretório `backend`, criar o arquivo de ambiente:

```bash
cp .env.template .env
```

Preencha as chaves e modelo conforme necessário.

### 4) (Opcional) Modelos locais com Ollama

```bash
ollama list
ollama pull qwen2.5vl:3b
ollama pull qwen2.5vl:7b
```

Ver detalhes em `backend/MODELOS.md`.

---

## Execução

### Subir backend e frontend juntos

```bash
mise run dev
```

Serviços:

- Backend: `http://localhost:8080`
- Docs da API: `http://localhost:8080/docs`
- Frontend: `http://localhost:3000`

### Execução individual (opcional)

Backend:

```bash
cd backend
uv run uvicorn app.main:app --reload --port 8080
```

Frontend:

```bash
cd frontend
pnpm run dev
```

---

## Fluxo de processamento da aplicação

1. Usuário envia arquivo pelo frontend.
2. Backend recebe em um dos endpoints:
	 - `POST /api/v1/analyze-image`
	 - `POST /api/v1/analyze-json`
3. Para imagem, o serviço de visão extrai arquitetura em JSON.
4. A arquitetura é normalizada via `ArchitectureModel` (Pydantic).
5. O serviço STRIDE executa threat modeling com o JSON normalizado.
6. A API retorna resposta consolidada com metadados, arquitetura, relatórios e tempos de execução.
7. O frontend exibe em `AnalysisResultDisplay` e salva no `localStorage` via `useJsonStorage`.

---

## Destaque especial: prompts em `backend/app/llm/prompts.py`

Os prompts são parte central do comportamento do sistema, pois controlam a estrutura da saída do LLM e o nível técnico da análise.

### Extração de arquitetura (visão)

- `SYSTEM_ANALYZER_PROMPT`
	- solicita componentes, fluxos de dados, trust boundaries e ativos;
	- exige classificação de confiança por componente;
	- obriga retorno em JSON estruturado, sem texto extra.

- `USER_ANALYZER_PROMPT`
	- aciona a tarefa de extração baseada na imagem.

### Threat modeling STRIDE (texto)

- `SYSTEM_THREAT_MODELING_PROMPT`
	- exige análise STRIDE completa por elementos arquiteturais;
	- pede cenários plausíveis, impactos e mitigação técnica acionável;
	- define produção de relatório técnico e tabela priorizável.

- `USER_THREAT_MODELING_PROMPT`
	- exige JSON único válido com schema fixo;
	- injeta a arquitetura via `{{ARCHITECTURE_JSON_CONTENT}}`;
	- força consistência entre relatório original e versão traduzida para pt-BR.

Em resumo, `prompts.py` estabelece um contrato de entrada/saída para reduzir ambiguidade e facilitar consumo no frontend.

---

## Resumo do frontend

1. Usuário envia arquivo pela tela de análise.
2. `analyzeFileAction` executa chamada ao backend.
3. Resultado é exibido no `AnalysisResultDisplay`.
4. Arquivo de análise é armazenado no navegador.
5. Lista de arquivos permite reabrir, baixar, remover e limpar análises.

---

## Estrutura do projeto

```text
architecture-analyzer/
├── backend/
│   ├── app/
│   │   ├── api/v1/endpoints/
│   │   ├── llm/
│   │   ├── services/
│   │   │   ├── normalization/
│   │   │   ├── stride/
│   │   │   └── vision/
│   │   ├── config.py
│   │   ├── main.py
│   │   └── schemas.py
│   ├── MODELOS.md
│   ├── pyproject.toml
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/system-analyzer/
│   │   └── lib/
│   ├── package.json
│   └── README.md
├── mise.toml
└── README.md
```

## Referências

- https://github.com/yacwagh/arrows
- https://developers.openai.com/api/docs/guides/structured-outputs