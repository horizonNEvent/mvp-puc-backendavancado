# GameVault API — Backend

API REST em **Node.js + Express** para o catálogo de jogos do MVP **Desenvolvimento Front-end Avançado** (PUC-Rio).

Este repositório é **complementar** ao front-end. Conforme o requisito do MVP, o front-end **simula** requisições ao servidor lendo um JSON local (`src/data/games.json`) — não depende desta API para funcionar. Esta API serve como referência de backend REST e pode ser usada em estudos ou extensões futuras.

Os dados ficam persistidos em `data/games.json`.

---

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/games` | Lista todos os jogos |
| `GET` | `/api/games/:id` | Busca um jogo pelo id |
| `POST` | `/api/games` | Cria um novo jogo |
| `PUT` | `/api/games/:id` | Atualiza um jogo |
| `DELETE` | `/api/games/:id` | Remove um jogo |

---

## Instalação e execução

### Pré-requisitos
- [Node.js](https://nodejs.org/) 18 ou superior

### Passo a passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/horizonNEvent/mvp-puc-backendavancado.git
   cd mvp-puc-backendavancado
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor**
   ```bash
   npm run dev
   ```
   A API ficará disponível em `http://localhost:3001`.

---

## Variáveis de ambiente

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `PORT` | `3001` | Porta em que a API escuta |

---

## Repositório relacionado

- **Front-end (entrega do MVP):** https://github.com/horizonNEvent/mvp-puc-frontavancado

---

## Autor

**horizonNEvent** — Projeto desenvolvido para a disciplina de Desenvolvimento Front-end Avançado — PUC-Rio.
