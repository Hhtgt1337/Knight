var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Тамплиера */
router.get('/templar', function(req, res, next) {
  res.send("<h1>Страница Тамплиера</h1>");
});

/* Страница Шевалье */
router.get('/chevalier', function(req, res, next) {
  res.send("<h1>Страница Шевалье</h1>");
});

/* Страница Риттера */
router.get('/ritter', function(req, res, next) {
  res.send("<h1>Страница Риттера</h1>");
});

module.exports = router;
