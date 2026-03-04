import express from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.json(
        {hola: "Hola, Bienvenid@"}
    )
})

app.get('/aprendices', (req, res) => {
    res.json([
        { name: "Jhon", age: 40, ficha: "2994281" },
        { name: "Marcela", age: 20, ficha: "2994282" },
        { name: "Julian", age: 30, ficha: "2994283" }
    ])
})

app.get('/programas', (req, res) => {
    res.json([
        { ficha: "2994281", programa: "ADSO" },
        { ficha: "2994282", programa: "HSEQ" },
        { ficha: "2994283", programa: "Telecomunicaciones" }
    ])
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})