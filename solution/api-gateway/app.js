var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

// --- SWAGGER IMPORTS ---
var swaggerUi = require('swagger-ui-express');
var swaggerJsdoc = require('swagger-jsdoc');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var ratingsRouter = require('./routes/ratings');
var catalogRouter = require('./routes/catalog');
var recommendationsRouter = require('./routes/recommendations');
var statsRouter = require('./routes/stats');
var favsRouter = require('./routes/favs');



var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


// --- SWAGGER CONFIGURATION ---
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Anime API Gateway',
      version: '1.0.0',
      description: 'Main Gateway documentation. Routes requests to Microservices.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Main Server',
      },
    ],
  },
  // Files to look for documentation comments
  apis: [path.join(__dirname, 'routes/*.js')],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
// Route to serve the documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/ratings', ratingsRouter);
app.use('/api/catalog', catalogRouter);
app.use('/api/recommendations', recommendationsRouter);
app.use('/api/stats', statsRouter);
app.use('/api/favs', favsRouter);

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
