const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const User = require('../models/User'); 

// 1. Serialization/Deserialization (Ignore for now, as we use session: false)

// 2. Google Strategy Setup
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/api/auth/google/callback" 
  },
  async (accessToken, refreshToken, profile, done) => {
    // 🚨 LOGGING ADDED HERE
    console.log("--- Passport Google Callback Hit ---");
    console.log("Profile Display Name:", profile.displayName);
    console.log("Profile Emails:", profile.emails); // Check if email is available

    try {
      // Check if email is present (critical)
      const email = profile.emails && profile.emails.length > 0 ? profile.emails[0].value : null;

      if (!email) {
          console.log("ERROR: Email not received from Google.");
          return done(null, false); // Authentication failure if email is missing
      }

      let user = await User.findOne({ email });

      if (!user) {
        console.log("User not found, creating new user:", email);
        user = await User.create({
          name: profile.displayName,
          email: email,
          password: 'OAuth_User_' + new Date().getTime(), 
        });
      }
      console.log("Authentication SUCCESS for user:", user.email);
      done(null, user);
    } catch (err) {
      // Database error or other internal error
      console.error("Passport Error during DB operation:", err);
      done(err, null);
    }
  }
));

// 3. Facebook Strategy Setup (Same logging logic will be used here)
// ... (Facebook Strategy Code remains the same, but add console logs for safety)

// ...