// API REST do GameVault — serve e persiste os jogos em um arquivo JSON.
// O front-end consome estes endpoints em vez de ler o JSON localmente.

import express from 'express'
import cors from 'cors'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_FILE = path.join(__dirname, 'data', 'games.json')
const PORT = process.env.PORT || 3001

const app = express()

app.use(cors())
app.use(express.json())

// Pequeno atraso para simular latência de rede (como no requisito do MVP)
function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function readGames() {
  const raw = await fs.readFile(DATA_FILE, 'utf-8')
  return JSON.parse(raw)
}

async function writeGames(games) {
  await fs.writeFile(DATA_FILE, JSON.stringify(games, null, 2), 'utf-8')
}

// GET /api/games — lista todos os jogos
app.get('/api/games', async (_req, res) => {
  try {
    await delay(500)
    const games = await readGames()
    res.json(games)
  } catch {
    res.status(500).json({ error: 'Erro ao carregar os jogos.' })
  }
})

// GET /api/games/:id — busca um jogo pelo id
app.get('/api/games/:id', async (req, res) => {
  try {
    await delay(300)
    const games = await readGames()
    const game = games.find((g) => g.id === Number(req.params.id))
    if (!game) {
      return res.status(404).json({ error: 'Jogo não encontrado.' })
    }
    res.json(game)
  } catch {
    res.status(500).json({ error: 'Erro ao buscar o jogo.' })
  }
})

// POST /api/games — cria um novo jogo
app.post('/api/games', async (req, res) => {
  try {
    await delay(400)
    const games = await readGames()
    const novo = {
      ...req.body,
      id: Date.now(),
    }
    games.unshift(novo)
    await writeGames(games)
    res.status(201).json(novo)
  } catch {
    res.status(500).json({ error: 'Erro ao criar o jogo.' })
  }
})

// PUT /api/games/:id — atualiza um jogo existente
app.put('/api/games/:id', async (req, res) => {
  try {
    await delay(400)
    const id = Number(req.params.id)
    const games = await readGames()
    const index = games.findIndex((g) => g.id === id)
    if (index === -1) {
      return res.status(404).json({ error: 'Jogo não encontrado.' })
    }
    const atualizado = { ...games[index], ...req.body, id }
    games[index] = atualizado
    await writeGames(games)
    res.json(atualizado)
  } catch {
    res.status(500).json({ error: 'Erro ao atualizar o jogo.' })
  }
})

// DELETE /api/games/:id — remove um jogo
app.delete('/api/games/:id', async (req, res) => {
  try {
    await delay(300)
    const id = Number(req.params.id)
    const games = await readGames()
    const filtrados = games.filter((g) => g.id !== id)
    if (filtrados.length === games.length) {
      return res.status(404).json({ error: 'Jogo não encontrado.' })
    }
    await writeGames(filtrados)
    res.status(204).send()
  } catch {
    res.status(500).json({ error: 'Erro ao excluir o jogo.' })
  }
})

app.listen(PORT, () => {
  console.log(`GameVault API rodando em http://localhost:${PORT}`)
})
