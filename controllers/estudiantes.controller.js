const estudiantes = [
    { id: 1, nombre: "Ana García", edad: 18, correo: "ana.garcia@email.com" },
    { id: 2, nombre: "Carlos López", edad: 17, correo: "carlos.lopez@email.com" },
    { id: 3, nombre: "María Pérez", edad: 18, correo: "maria.p@email.com" }
]

const obtenerEstudiantes = (req, res) => {
    res.status(200).json(estudiantes)
}

const obtenerEstudiantePorId = (req, res) => {
    const id = Number(req.params.estudianteId)
    const encontrar_estudiante = estudiantes.find(e => e.id === id)

    if (!encontrar_estudiante) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }

    res.status(200).json(encontrar_estudiante)
}

const crearEstudiante = (req, res) => {
    const { nombre, edad, correo } = req.body

    const nuevoEstudiante = {
        id: estudiantes.length + 1,
        nombre,
        edad,
        correo
    }

    estudiantes.push(nuevoEstudiante)

    res.status(201).json({
        message: 'Registrado exitosamente',
        estudiante: nuevoEstudiante
    })
}

const actualizarCorreo = (req, res) => {
    const id = Number(req.params.estudianteId)
    const encontrar_estudiante = estudiantes.find(e => e.id === id)

    if (!encontrar_estudiante) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }

    const { nuevo_correo } = req.body
    encontrar_estudiante.correo = nuevo_correo

    res.status(200).json({
        message: 'Correo actualizado exitosamente',
        estudiante: encontrar_estudiante
    })
}

module.exports = { 
    obtenerEstudiantes, 
    obtenerEstudiantePorId, 
    crearEstudiante, 
    actualizarCorreo 
}