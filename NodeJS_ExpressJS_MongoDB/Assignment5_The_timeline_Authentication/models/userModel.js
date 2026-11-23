const mongoose = require('mongoose');
const {isEmail} = require('validator');

const Schema = mongoose.Schema;

const userSchema = new Schema({
    firstName: {
        type: String,
        required:[true, 'First Name is required'],
        trim: true
    },
    lastName: {
        type: String,
        required:[true, 'Last Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        validate: [isEmail, 'Please enter valida email']
    },
    password: {
        type: String,
        required:[true,'Password is a must'],
        minlength: 6
    }
}, {timestamps: true});

// fire function before doc is saved to db
//-------------------------------------------
// userSchema.pre('save, async function (next){
// const salt = await bcrypt.genSalt();
// this.password = await bcrypt.hash(this.password,salt);
// next();  
//})

//Static method to login user
//userSchema.statics.login = async function(email, password){
//  const user = await this.findOne({email});
//  if(user){
//      const auth = await bcrypt.compare(password, user.password)
//      if(auth){
//          return user;
//      }
//      throw Error('incorrect password');
//  }
//  throw Error('incorrect Email');
//}

module.exports = mongoose.model('User',userSchema);