const express = require('express');
const router = express.Router();
const userhelper = require('../helpers/user-helper');

function authMiddleware(req, res, next) {
  if (req.session.user) return next();
  return res.redirect('/');
}

router.get('/', (req, res) => {
  res.render('loginPage', { loginError: false, errorMessage: '' });
});

router.post('/login', async (req, res) => {
  try {
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();
    if (!email || !password) return res.render('loginPage', { loginError: true, errorMessage: 'Email and password are required' });

    const response = await userhelper.douserLogin({ email, password });

    if (!response.status) {
      if (response.emailExists) return res.render('loginPage', { loginError: true, errorMessage: 'Incorrect password' });
      return res.redirect('/signup');
    }

    req.session.user = { id: response.user.id, email: response.user.email };
    res.redirect('/portal');
  } catch (err) {
    res.render('loginPage', { loginError: true, errorMessage: 'Login failed. Try again.' });
  }
});

router.get('/signup', (req, res) => {
  res.render('signupPage', { signupError: false, errorMessage: '' });
});

router.post('/signup', async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();
    if (!name || !email || !password) return res.render('signupPage', { signupError: true, errorMessage: 'All fields are required' });

    const response = await userhelper.doSignup({ name, email, password });
    if (response.status) return res.redirect('/');
    return res.render('signupPage', { signupError: true, errorMessage: response.message });
  } catch (err) {
    res.render('signupPage', { signupError: true, errorMessage: 'Signup failed. Try again.' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    res.redirect('/');
  });
});

router.get('/portal', authMiddleware, async (req, res) => {
  try {
    const customers = await userhelper.getCustomers();
    res.render('portalPage', { customers });
  } catch (err) {
    res.render('portalPage', { customers: [], error: 'Unable to load customers' });
  }
});

router.get('/portal', async (req, res) => {
  try {
    const customers = await userhelper.getCustomers();
    res.render('portalPage', { customers });
  } catch (err) {
    console.error("Portal load error:", err);
    res.render('portalPage', { customers: [], error: "Unable to load customers" });
  }
});
router.post("/register", async (req, res) => {
  try {
    const result = await userhelper.registerCustomer(req.body);
    //res.json({ message: "Customer registered", id: result.insertId });
     res.redirect('/portal');
} catch (err) {
    res.status(500).json({ error: "Registration failed" });
  }
});

router.get("/list", async (req, res) => {
  try {
    const customers = await userhelper.getCustomers();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: "Unable to fetch customers" });
  }
});

router.get("/search", async (req, res) => {
  try {
    const q = req.query.q || "";
    const results = await userhelper.searchCustomers(q);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
});
module.exports = router;
