var express = require('express');
var passport = require('passport');
var Account = require('../models/account');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Sea Creature App', user: req.user });
});

router.get('/register', function(req, res) {
  res.render('register', { title: 'Sea Creature App Registration' });
});

router.post('/register', function(req, res) {
  const username = req.body.username;

  Account.findOne({ username: username })
  .then(function (user) {
    if (user != null) 
    {
      console.log("exists" + username)
      return res.render('register', 
        {
          title: 'Sea Creature App Registration',
          message: 'Existing user',
          account: username
        });
    }

    let newAccount = new Account({ username: username });

    return Account.register(newAccount, req.body.password)
    .then(function (user) {
      console.log('Sucess, redirect');
      return res.redirect('/');
    })
    .catch(function (err) {
      console.log("db creation issue " + err)
      return res.render('register', 
        { 
          title: 'Sea Creature App Registration',
          message: 'access error',
          account : username 
        });
    });
  })
  .catch(function (err)
  {
    return res.render('register', 
      { 
        title: 'Sea Creature App Registration',
        message: 'Registration error',
        account : username 
      });
  });
});

router.get('/login', function(req, res) {
  res.render('login', { title: 'Sea Creature App Login' });
});

router.post('/login', passport.authenticate('local'), function(req, res) {
  if (req.session.toReturn)
  {
    console.log("Send it back to " + req.session.toReturn)
    res.redirect(req.session.toReturn);
  }
  res.redirect('/');
});

router.get('/logout', function(req, res) {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

router.get('/ping', function(req, res){
  res.status(200).send("pong!");
});

module.exports = router;
