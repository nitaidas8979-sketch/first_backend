require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/instgram', (req, res) => {
  res.send('forest_hush_')
})

app.get(`/login`, (req, res) => {
  res.send('<h1>pless login at chai aur code</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
