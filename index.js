const express = require('express')
const cors = require('cors')
const estudiantesRoutes = require('./routes/estudiantes.route')

const app = express()
app.use(cors()) 
app.use(express.json())
const PORT = process.env.PORT || 3000

// ruta de raiz
app.get('/', (req, res) => {
    res.json({ 
        mensaje: 'Bienvenidos a la API Estudiantes',
        version: '1.0.0',
        rutas: {
            estudiantes: '/estudiantes'
        }
    })
})

app.use('/api/estudiantes', estudiantesRoutes)

app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:3000/")
})