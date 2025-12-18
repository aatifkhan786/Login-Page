const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const oauthRoutes = require('./routes/oauthRoutes');

dotenv.config();
connectDB(); 

const app = express();

// --- PASSPORT/OAUTH CONFIGURATION LOAD ---
require('./config/passport'); 


// --- MIDDLEWARE ---
// 1. CORS: Allows cross-origin requests
app.use(cors({
    origin: process.env.FRONTEND_URL, 
    credentials: true, 
}));

// 2. Body Parser
app.use(express.json()); 

// 3. Session Middleware (MUST be before Passport initialization)
app.use(session({
    secret: process.env.SESSION_SECRET, 
    resave: false, 
    saveUninitialized: false, 
    // 🚨 Corrected Cookie Settings for Localhost Development
    cookie: { 
        sameSite: 'lax',   // Allows cookies to be sent on cross-site subrequests
        secure: false,     // Must be false on plain HTTP (localhost)
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

// 4. Passport Middleware
app.use(passport.initialize());
app.use(passport.session());


// --- ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/auth', oauthRoutes);


// --- SERVER START ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});