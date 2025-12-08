var express = require('express');
var router = express.Router();
var fs = require('fs');
var path = require('path');

// Middleware para requerir login
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

// Muestra la galería del usuario loggeado
router.get('/galeria', requireLogin, (req, res) => {
  const peliculas = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/peliculas.json')));
  const users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json')));
  const user = users.find(u => u.username === req.session.user.username);
  
  if (!user) return res.redirect('/login'); 
  
  const misPeliculas = user.copies
    .map(copia => {
      const pelicula = peliculas.find(p => p.id === copia.id_movie);
      return pelicula ? { pelicula, copia } : null;
    })
    .filter(obj => obj);
    
  res.render('migaleria', { misPeliculas, user: req.session.user }); 
});

module.exports = router;