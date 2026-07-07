const express = require('express')
const router = express.Router()
const { 
    obtenerEstudiantes, 
    obtenerEstudiantePorId,
    crearEstudiante,
    actualizarCorreo
} = require('../controllers/estudiantes.controller')

router.get('/', obtenerEstudiantes)
router.get('/:estudianteId', obtenerEstudiantePorId)
router.post('/', crearEstudiante)
router.patch('/:estudianteId', actualizarCorreo)

module.exports = router