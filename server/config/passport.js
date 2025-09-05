const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/user');
const passport = require('passport')

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "http://localhost:5000/api/auth/google/callback", // use full URL
},
async (accessToken, refreshToken, profile, done) => {
  try {
    const existingUser = await User.findOne({ email: profile.emails[0].value });
    if (existingUser) return done(null, existingUser);

    const newUser = new User({
      name: profile.displayName,
      email: profile.emails[0].value,
      password: '', // not required for Google
      role: 'user',
    });

    await newUser.save();
    return done(null, newUser);
  } catch (err) {
    done(err, null);
  }
}));
