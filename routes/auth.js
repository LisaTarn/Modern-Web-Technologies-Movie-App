const express = require('express');
const router = express.Router();
const User = require('../models/user');

//  REGISTER PAGE 
router.get("/register", (req, res) => {
    res.render("register", { errors: [], formData: {} });
});

// HANDLE REGISTRATION 
router.post("/register", async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    let errors = [];

    if (!name || !email || !password) {
        errors.push("All fields are required.");
    }

    if (password !== confirmPassword) {
        errors.push("Passwords do not match.");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        errors.push("Email already registered.");
    }

    if (errors.length > 0) {
        return res.render("register", { errors, formData: req.body });
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.redirect("/login");
});

// LOGIN PAGE 
router.get("/login", (req, res) => {
    res.render("login", { errors: [] });
});

//  HANDLE LOGIN 
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    let user = await User.findOne({ email });

    if (!user || user.password !== password) {
        return res.render("login", { errors: ["Invalid email or password"] });
    }

    // Save user session
    req.session.user = user;

    res.redirect("/movies");
});

// LOGOUT 
router.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});

module.exports = router;
