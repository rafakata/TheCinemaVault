var express = require('express');
var router = express.Router();
var fs = require('fs');
var path = require('path');

// Muestra el formulario de login
router.get('/login', function(req, res, next) {
  res.render('login', { user: req.session.user }); 
});

// Procesa el login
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
  req.session.user = user;
  return res.json({ success: true });
});

// Procesa el logout
router.post('/logout', function(req, res, next) {
  req.session.destroy(function(err) {
    res.json({ success: true });
  });
});

module.exports = router;