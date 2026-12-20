const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var schema = mongoose.Schema({ name: String })

schema.methods.hello = function(){
   console.log(this.name + " — доблестный рыцарь")
}

const Knight = mongoose.model('Knight', schema);

const knight = new Knight({ name: 'Ланселот' });
knight.save().then(() => {
  knight.hello();
  mongoose.disconnect();
});
