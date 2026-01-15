var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var mongoose = require('mongoose');
var cors = require('cors');

var connectDB = require('./databases/connection');

var app = express();
connectDB();

// ... altri import (express, mongoose, cors ...)
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

// Configurazione Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Rating Service API',
      version: '1.0.0',
      description: 'API to manage anime ratings (MongoDB)',
    },
    servers: [
      {
        url: 'http://localhost:3001',
      },
    ],
  },
  // Qui gli diciamo DOVE cercare i commenti per generare la doc
  apis: [path.join(__dirname, 'routes/*.js')],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// ... qui sotto ci sono le tue route (app.use('/', ...))
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var ratingsRouter = require('./routes/ratings');
var recommendationsRouter = require('./routes/recommendations');
var statsRouter = require('./routes/stats');
var favsRouter = require('./routes/favs');



app.use(cors());

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/ratings', ratingsRouter);
app.use('/recommendations', recommendationsRouter);
app.use('/stats', statsRouter);
app.use('/favs', favsRouter);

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
