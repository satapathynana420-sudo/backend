require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/nana', (req, res) => {
  res.send('Hello!')
})

app.get('/login',(req,res)=>{
    res.send(`<h1>login to your account</h1> `)
})

app.get('/youtube',(req,res)=>{
    res.send(`<h1>hi nana </h2>`)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
