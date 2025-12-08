var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var fs = require('fs');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// Configuración de sesión
app.use(session({
  secret: 'cinemavault_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Cambia a true si usas HTTPS
}));
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// Ruta para mostrar el detalle de una película
app.get('/pelicula/:id', (req, res) => {
  const peliculas = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'peliculas.json')));
  const users = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'users.json')));
  const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
  if (!pelicula) return res.status(404).send('Película no encontrada');

  // Buscar el usuario propietario y su copia
  let propietario = null;
  let copia = null;
  for (const user of users) {
    const found = user.copies.find(c => c.id_movie === pelicula.id);
    if (found) {
      propietario = user;
      copia = found;
      break;
    }
  }

  res.render('pelicula', { pelicula, propietario, copia });
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
