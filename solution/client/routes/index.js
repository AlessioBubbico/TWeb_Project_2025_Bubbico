var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Anime Database' });
});

/* GET anime detail page. */
router.get('/detail', function(req, res, next) {
  res.render('anime-detail', { title: 'Anime Detail' });
});

/* GET character detail page. */
router.get('/character', function(req, res, next) {
  res.render('character', { title: 'Character Detail' });
})

/* GET person detail page. */
router.get('/person', function(req, res, next) {
  res.render('person', { title: 'Person Detail' });
});
module.exports = router;
