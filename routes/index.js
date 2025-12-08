var express = require('express');
var router = express.Router();
var fs = require('fs');
var path = require('path');
var session = require('express-session');

// Logout
router.post('/logout', function(req, res, next) {
  req.session.destroy(function(err) {
    res.json({ success: true });
  });
});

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

router.get('/login', function(req, res, next) {
  res.render('login');
});

// Login POST
router.post('/login', function(req, res, next) {
  const usersPath = path.join(__dirname, '../data/users.json');
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  } catch (e) {
    return res.status(500).json({ success: false, message: 'Error interno de usuarios.' });
  }
  const { usuario, password } = req.body;
  const user = users.find(u => u.username === usuario);
  if (!user) {
    return res.status(400).json({ success: false, message: 'Este usuario no existe, por favor, regístrese.' });
  }
  if (user.password !== password) {
    return res.status(401).json({ success: false, message: 'La contraseña o el usuario están equivocados.' });
  }
  // Login correcto
  req.session.user = user;
  return res.json({ success: true });
});
router.get('/contacto', function(req, res, next) {
  res.render('contacto');
});

// Enlaces entre páginas
router.get('/soporte', function(req, res, next) {
  res.redirect('/contacto');
});
router.get('/galeria', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  const peliculas = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/peliculas.json')));
  const users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json')));
  const user = users.find(u => u.username === req.session.user.username);
  if (!user) return res.redirect('/login');
  // Relacionar cada copia con su película
  const misPeliculas = user.copies
    .map(copia => {
      const pelicula = peliculas.find(p => p.id === copia.id_movie);
      return pelicula ? { pelicula, copia } : null;
    })
    .filter(obj => obj);
  res.render('migaleria', { misPeliculas, user });
});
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
