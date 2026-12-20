const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var Knight = require('./models/knight.js').Knight;

var knight = new Knight({
   title: "Тамплиер",
   nick: "templar"
})

knight.save().then(() => mongoose.disconnect());
