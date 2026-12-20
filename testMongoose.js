const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

const Knight = mongoose.model('Knight', { name: String });

const knight = new Knight({ name: 'Ланселот' });
knight.save().then(() => console.log('Рыцарь сохранён'));
