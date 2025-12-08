var express = require('express');
var router = express.Router();
var fs = require('fs');
var path = require('path');
var session = require('express-session');

// Página principal: muestra todas las películas
router.get('/', function(req, res, next) {
  const dataPath = path.join(__dirname, '../data/peliculas.json');
  let peliculas = [];
  try {
    peliculas = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  } catch (e) {
    peliculas = [];
  }
  let user = null;
  if (req.session && req.session.user) {
    user = req.session.user;
  }
  res.render('index', { peliculas, user });
});

// Página de contacto
router.get('/contacto', function(req, res, next) {
  res.render('contacto', { user: req.session.user });
});

// Redirección de soporte a contacto
router.get('/soporte', function(req, res, next) {
  res.redirect('/contacto');
});

// Página de detalle de película
router.get('/pelicula/:id', (req, res) => {
  const peliculas = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/peliculas.json')));
  const users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json')));
  const pelicula = peliculas.find(p => p.id === Number(req.params.id));
  if (!pelicula) return res.status(404).send('Película no encontrada');

  let copia = null;
  let propietario = null;

  // Busca la copia en el usuario loggeado
  if (req.session.user) {
    const user = users.find(u => u.username === req.session.user.username);
    copia = user.copies.find(c => c.id_movie === pelicula.id);
    propietario = user;
  }

  // Si no tiene copia, busca en otros usuarios
  if (!copia) {
    for (const user of users) {
      const found = user.copies.find(c => c.id_movie === pelicula.id);
      if (found) {
        copia = found;
        propietario = user;
        break;
      }
    }
  }

  res.render('pelicula', { pelicula, propietario, copia, user: req.session.user });
});

module.exports = router;