var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Anime Database' });
});

router.get('/dettaglio', function(req, res, next) {
  res.render('dettaglio', { title: 'Anime Detail' });
});
module.exports = router;
