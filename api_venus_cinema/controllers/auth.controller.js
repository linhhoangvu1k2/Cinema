// controllers/auth.controller.js
const Auth = require('../models/auth.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = (req, res) => {
  const newUser = req.body;
  Auth.register(newUser, (err, result) => {
    if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: "Email already exists." });
        }
        return res.status(500).json({ error: err });
    }
    res.status(201).json({ message: "User registered successfully", userId: result.insertId });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  Auth.findByEmail(email, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(401).json({ message: "Invalid credentials." });

    const user = results[0];
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ error: err });
      if (!isMatch) return res.status(401).json({ message: "Invalid credentials." });

      const payload = { id: user.id, email: user.email };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
      
      res.json({ message: "Login successful", token: token });
    });
  });
};