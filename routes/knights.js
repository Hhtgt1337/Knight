var express = require('express')
var router = express.Router()
var Knight = require('../models/knight').Knight;

/* Страница рыцарей */
router.get("/:nick", async function(req, res, next) {
   var knights = await Knight.find({nick: req.params.nick});
   console.log(knights)
   if(!knights.length) return next(new Error("Нет такого рыцаря в нашем списке"))
   var knight = knights[0];
   res.render('knight', {
       title: knight.title,
       picture: knight.avatar,
       desc: knight.desc
   })
});

module.exports = router;
