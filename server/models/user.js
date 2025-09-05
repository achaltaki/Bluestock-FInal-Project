const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Keep this optional for Google users
  googleId: { type: String }, // New field for Google auth users
  photo: { type: String } ,
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
  // Optional: Store profile image from Google
});

module.exports = mongoose.model('User', userSchema);
