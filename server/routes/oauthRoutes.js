const express = require('express');
const router = require('express').Router(); // Use require('express').Router()
const passport = require('passport');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// --- GOOGLE ROUTES ---
router.get('/google', 
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

// 🚨 Google Callback Route (session: false added)
router.get('/google/callback', 
    passport.authenticate('google', { failureRedirect: process.env.FRONTEND_URL + '/login', session: false }),
    (req, res) => {
        // Success: Redirect to Frontend Home page
        const token = generateToken(req.user._id);
        const name = req.user.name;
        res.redirect(`${process.env.FRONTEND_URL}/home?token=${token}&name=${name}`);
    }
);

// --- FACEBOOK ROUTES ---
router.get('/facebook', 
    passport.authenticate('facebook', { scope: ['email'] })
);

// 🚨 Facebook Callback Route (session: false added)
router.get('/facebook/callback', 
    passport.authenticate('facebook', { failureRedirect: process.env.FRONTEND_URL + '/login', session: false }),
    (req, res) => {
        // Success: Redirect to Frontend Home page
        const token = generateToken(req.user._id);
        const name = req.user.name;
        res.redirect(`${process.env.FRONTEND_URL}/home?token=${token}&name=${name}`);
    }
);

module.exports = router;