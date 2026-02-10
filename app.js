const express = require('express');
const hbs = require('hbs');

const app = express();
const PORT = 3000;

/* Archivos estáticos */
app.use(express.static('public'));

/* Motor de vistas */
app.set('view engine', 'hbs');

/* Registrar parciales */
hbs.registerPartials(__dirname + '/views/partials');

/* Helper */
hbs.registerHelper('priorityClass', function(priority) {
  if (priority === 'alta') return 'priority-high';
  if (priority === 'media') return 'priority-medium';
  return 'priority-low';
});

/* Ruta perfil */
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Ana',
    profesion: 'Desarrolladora Web'
  });
});

/* Ruta dashboard */
app.get('/dashboard', (req, res) => {
  const data = {
    user: {
      name: 'Carlos',
      isAdmin: true
    },
    projects: [
      {
        name: 'API Gateway',
        isCompleted: false,
        tasks: [
          { description: 'Diseñar endpoints', priority: 'alta' },
          { description: 'Implementar JWT', priority: 'alta' },
          { description: 'Crear documentación', priority: 'media' }
        ]
      },
      {
        name: 'Refactor Frontend',
        isCompleted: true,
        tasks: [
          { description: 'Migrar a React 18', priority: 'baja' },
          { description: 'Actualizar dependencias', priority: 'baja' }
        ]
      },
      {
        name: 'Base de Datos',
        isCompleted: false,
        tasks: []
      }
    ]
  };

  res.render('dashboard', data);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});