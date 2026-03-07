import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { apiRouter } from './routes/apiRoutes.js'
import { startups } from './data/data.js'

const PORT = process.env.PORT || 8000

const app = express()

app.use(cors())

// Mock endpoint — simulates an external API res using local data
app.get('/mock/startups', (req, res) => {
  res.json(startups)
})

app.use('/api', apiRouter)

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found. Please check the API documentation.' })
})

app.listen(PORT, () => {
  console.log(`Server connected on port ${PORT}`)
})