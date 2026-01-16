var express = require('express');
var router = express.Router();


/**
 * GET home page.
 * Renders the index view with the title 'Anime Database'.
 */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Anime Database' });
});

/**
 * GET anime detail page.
 * Renders the anime-detail view with the title 'Anime Detail'.
 * */
router.get('/detail', function(req, res, next) {
  res.render('anime-detail', { title: 'Anime Detail' });
});

/** GET character detail page.
 * Renders the character view with the title 'Character Detail'.
 */
router.get('/character', function(req, res, next) {
  res.render('character', { title: 'Character Detail' });
})

/** GET person detail page.
 * Renders the person view with the title 'Person Detail'.
 */
router.get('/person', function(req, res, next) {
  res.render('person', { title: 'Person Detail' });
});

/** GET user profile page.
 * Renders the profile view with the title 'User Detail'.
 */
router.get('/profile', function(req, res, next) {
  res.render('profile', { title: 'User Detail' });
});

/**
 * GET login page.
 * Renders the login view with the title 'Login'.
 */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Login' });
});
module.exports = router;
