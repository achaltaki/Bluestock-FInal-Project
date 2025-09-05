const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { LocalStorage } = require('node-localstorage');
const passport = require("passport");
const session = require("express-session");
const cookieSession = require("cookie-session");
const localStorage = new LocalStorage('./scratch');
const User = require('./models/user')
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'; // Keep this safe


require('dotenv').config();
require("./config/passport");


// Middleware to check if user is logged in
const checkAuth = (req, res, next) => {
  localStorage.setItem('user', JSON.stringify(res.data.user));

  next();
};

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

const MongoStore = require('connect-mongo');

app.use(session({
  secret: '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',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'sessions'
  }),
  cookie: {
    secure: false, // true if using HTTPS
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));


app.use(passport.initialize());
app.use(passport.session());


// Routes
app.get("/", (req, res) => {
  res.send("Welcome to the Bluestock API");
});

app.get("/api/auth/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => {
  User.findById(id)
    .then(user => done(null, user))
    .catch(err => done(err));
});
app.get('/api/auth/user', (req, res) => {
  if (req.isAuthenticated()) {
    res.json(req.user);
  } else {
    res.status(401).json({ message: 'Not authenticated' });
  }
});


const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const ipoRoutes = require('./routes/ipoRoutes');
app.use('/api/ipos', ipoRoutes);

// const ongoingIpoRoutes = require('./routes/ongoingIpoRoutes');
// app.use('/api/ipos', ongoingIpoRoutes);

// const newListedIpoRoutes = require('./routes/newListedIpoRoutes');
// app.use('/api/ipos', newListedIpoRoutes);

const dashboardRoutes = require('./routes/dashboard');
app.use('/api', dashboardRoutes);

const brokerRoutes = require('./routes/brokers');
app.use('/api/brokers', brokerRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

