var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Anime Database' });
});

router.get('/detail', function(req, res, next) {
  res.render('anime-detail', { title: 'Anime Detail' });
});
module.exports = router;
