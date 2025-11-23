var express = require('express');
var router = express.Router();
var fs = require('fs');
var path = require('path');

router.get('/', function(req, res, next) {
  const dataPath = path.join(__dirname, '../data/peliculas.json');
  let peliculas = [];
  try {
    peliculas = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  } catch (e) {
    peliculas = [];
  }
  res.render('index', { peliculas });
});

router.get('/login', function(req, res, next) {
  res.render('login');
});

router.get('/contacto', function(req, res, next) {
  res.render('contacto');
});

// Enlaces entre páginas
router.get('/soporte', function(req, res, next) {
  res.redirect('/contacto');
});

module.exports = router;
