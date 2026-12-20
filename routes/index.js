var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Тамплиера */
router.get('/templar', function(req, res, next) {
  res.render('knight', {
    title: 'Тамплиер',
    picture: '/images/templar.png',
    desc: 'Духовно-рыцарский орден, основанный для охраны паломников в Святой земле. Тамплиеры были одновременно монахами и воинами, а со временем стали ещё и банкирами: хранили деньги и выдавали расписки.'
  });
});

/* Страница Шевалье */
router.get('/chevalier', function(req, res, next) {
  res.render('knight', {
    title: 'Шевалье',
    picture: '/images/chevalier.png',
    desc: 'Французское слово «шевалье» означает «всадник». Служил королю или герцогу, участвовал в турнирах и славился куртуазностью — умением красиво ухаживать и слагать стихи в честь дамы.'
  });
});

/* Страница Риттера */
router.get('/ritter', function(req, res, next) {
  res.render('knight', {
    title: 'Риттер',
    picture: '/images/ritter.png',
    desc: 'Немецкий рыцарь, служивший императору или князю. Многие риттеры были имперскими рыцарями: подчинялись напрямую императору и жили в небольших каменных замках.'
  });
});

module.exports = router;
