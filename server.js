import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3001
const DATA_DIR = path.join(__dirname, 'data')

app.use(cors())
app.use(express.json())

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)

function readJSON(file) {
  const fp = path.join(DATA_DIR, file)
  if (!fs.existsSync(fp)) return null
  return JSON.parse(fs.readFileSync(fp, 'utf-8'))
}

function writeJSON(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2), 'utf-8')
}

// ── Parâmetros globais ────────────────────────────────────────────────────────
app.get('/api/parametros', (req, res) => {
  const data = readJSON('parametros.json') || {
    valor_investido: '',
    data_inicio: new Date().toISOString().slice(0, 10),
    data_fim_planejada: '',
    cdi_anual: 14.65,
    ipca_anual: 5.5,
    selic_anual: 14.5,
  }
  res.json(data)
})

app.post('/api/parametros', (req, res) => {
  writeJSON('parametros.json', req.body)
  res.json({ ok: true })
})

// ── Produtos / Produits (multi-pays) ─────────────────────────────────────────
// ?pais=BR  → produtos.json  (chave "produtos")
// ?pais=CIV → produits_civ.json (chave "produits")

function resolveArquivo(pais) {
  return pais === 'CIV' ? 'produits_civ.json' : 'produtos.json'
}
function resolveChave(pais) {
  return pais === 'CIV' ? 'produits' : 'produtos'
}

app.get('/api/produtos', (req, res) => {
  const pais  = req.query.pais || 'BR'
  const arq   = resolveArquivo(pais)
  const chave = resolveChave(pais)
  const data  = readJSON(arq) || { [chave]: [] }
  res.json(data[chave] || [])
})

app.post('/api/produtos', (req, res) => {
  const pais  = req.query.pais || 'BR'
  const arq   = resolveArquivo(pais)
  const chave = resolveChave(pais)
  const data  = readJSON(arq) || { [chave]: [] }
  const item  = { ...req.body, id: Date.now().toString() }
  data[chave].push(item)
  writeJSON(arq, data)
  res.json(item)
})

app.put('/api/produtos/:id', (req, res) => {
  const pais  = req.query.pais || 'BR'
  const arq   = resolveArquivo(pais)
  const chave = resolveChave(pais)
  const data  = readJSON(arq) || { [chave]: [] }
  const idx   = data[chave].findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  data[chave][idx] = { ...data[chave][idx], ...req.body, id: req.params.id }
  writeJSON(arq, data)
  res.json(data[chave][idx])
})

app.delete('/api/produtos/:id', (req, res) => {
  const pais  = req.query.pais || 'BR'
  const arq   = resolveArquivo(pais)
  const chave = resolveChave(pais)
  const data  = readJSON(arq) || { [chave]: [] }
  data[chave] = data[chave].filter(p => p.id !== req.params.id)
  writeJSON(arq, data)
  res.json({ ok: true })
})

app.post('/api/produtos/:id/confirmar', (req, res) => {
  const pais  = req.query.pais || 'BR'
  const arq   = resolveArquivo(pais)
  const chave = resolveChave(pais)
  const data  = readJSON(arq) || { [chave]: [] }
  const item  = data[chave].find(p => p.id === req.params.id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  item.confirmacoes = (item.confirmacoes || item.confirmations || 0) + 1
  item.ultima_confirmacao = item.derniere_confirmation = new Date().toISOString().slice(0, 10)
  writeJSON(arq, data)
  res.json({ confirmacoes: item.confirmacoes, ultima_confirmacao: item.ultima_confirmacao })
})

app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`))
