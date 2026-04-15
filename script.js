
require('dotenv').config()
const express = require('express')
const app = express()
const port = 4010

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/twitter', (req, res) => {
    res.send('AKASH')
})

app.get('/login', (req, res) => {
    res.send('<h1>I am a specialist at codeforces<h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>I am going to market')
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})


