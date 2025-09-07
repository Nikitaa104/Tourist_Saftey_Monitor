
require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const session = require("express-session");
const passport = require("passport");
const flash = require("connect-flash");
require("./config/passport")(passport);
const http = require('http'); // socket.io
const { Server } = require('socket.io');
const server = http.createServer(app);
const io = new Server(server); // create socket.io server

// io accessible in routes
app.set('io', io);

// Middleware
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.use(cors());

// Express session
app.use(session({
secret: "tsm_secret_key", // move to env later
resave: false,
saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 } // 7 days
}));

// Flash messages
app.use(flash());

// Global vars for flash + user
app.use((req, res, next) => {
res.locals.success_msg = req.flash("success_msg");
res.locals.error_msg = req.flash("error_msg");
res.locals.error = req.flash("error");
res.locals.user = req.user || null;
next();
});

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB connection
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tsm', {
useNewUrlParser: true,
useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
const authRoutes = require("./routes/auth");
const sosRouter = require('./routes/sos');
const issuesRouter = require('./routes/issues');
const alertsRouter = require('./routes/alerts');
app.use('/api/alerts', alertsRouter);

// app.use("/", (req, res, next) => {
// console.log("Request to:", req.method, req.url);
// next();
// }, issuesRouter);


app.use("/", authRoutes);
app.use("/api/alerts", alertsRouter);
app.use("/api/sos", sosRouter);
app.use("/", issuesRouter); // ✅ handles /report, /allreports, /dashboard

// Home page only (leave report/dashboard to issues.js)
app.get('/', (req, res) => res.render('pages/home'));

// Global error handler
app.use((err, req, res, next) => {
console.error("Global error handler:", err.stack || err.message);
res.status(500).send("Something broke! Check console for details.");
});


app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));

