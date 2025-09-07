
const express = require('express');
const router = express.Router();
const Issue = require('../models/issue');

// Protect routes (optional)
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  req.flash("error_msg", "Please log in first");
  return res.redirect("/login");
}

// Dashboard
router.get('/dashboard', ensureAuthenticated, (req, res) => {
  res.render('pages/dashboard', { user: req.user });
});

// Report form
router.get('/report', (req, res) => {
  res.render('pages/report', { error_msg: '', location: '', description: '' });
});

// POST /report - save report and redirect to /allreports
router.post('/report', async (req, res) => {
  try {
    console.log("📩 Received POST /report with body:", req.body);

    const { location, description } = req.body;

    if (!location || !description) {
      console.log("⚠️ Missing fields:", { location, description });
      return res.render('pages/report', {
        error_msg: 'All fields are required',
        location,
        description
      });
    }

    const issue = await Issue.create({ location, description });
    console.log("✅ Issue saved:", issue);
    const newIssue = await Issue.create({ location, description });

    // Emit new alert to all connected clients
    const io = req.app.get('io');
    io.emit('newAlert', {
      location: newIssue.location,
      description: newIssue.description,
      createdAt: newIssue.createdAt
    });
    res.redirect('/allreports');
  } catch (err) {
    console.error("❌ Error saving report:", err.message, err);
    res.status(500).send('Server Error: ' + err.message);
  }
});

// GET /allreports
router.get('/allreports', async (req, res) => {
  try {
    const reports = await Issue.find().sort({ createdAt: -1 });
    console.log("📄 Reports fetched:", reports.length);
    res.render('pages/allreports', { reports });
  } catch (err) {
    console.error("Error in /allreports route:", err);
    res.status(500).send("Server Error in /allreports");
  }
});


// Comment
router.post('/comment/:id', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.redirect('/allreports');

    await Issue.findByIdAndUpdate(req.params.id, {
      $push: { comments: { text } }
    });
    res.redirect('/allreports');
  } catch (err) {
    console.error("Error adding comment:", err.message);
    res.status(500).send('Server Error in /allreports');
  }
});

// Like
router.post('/like/:id', async (req, res) => {
  try {
    await Issue.findByIdAndUpdate(req.params.id, {
      $inc: { 'reactions.likes': 1 }
    });
    res.redirect('/allreports');
  } catch (err) {
    console.error("Error liking report:", err.message);
    res.status(500).send('Server Error in /allreports');
  }
});

module.exports = router;


