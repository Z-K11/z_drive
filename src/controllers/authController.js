import links from '../data/links.js';
import * as validator from '../config/validator.js';
import * as db from '../scripts/orm.js';
import * as encrypt from '../config/encryptor.js';
import { matchedData, validationResult } from 'express-validator';
import passport from '../config/passport.js';

// get user registration form
const get_register = (req, res) => {
  res.render('auth/register', { title: 'Sign-Up', links: links });
};

// get sign-in form
const get_log = (req, res) => {
  res.render('auth/log-in', { title: 'Sign In', links: links });
};

const post_reg = [
  // express-validator rules
  validator.validateRegistration,
  async (req, res, next) => {
    try {
      // check for validation fail
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        // show error messages
        return res.render('auth/register', {
          title: 'Sign-Up',
          links: links,
          error: errors.array(),
        });
      }
      // extract values from request
      const { f_name, l_name, email, pass } = matchedData(req);
      // encrypt password
      const password = await encrypt.encryptedPass(pass);
      // prisma request to create new user
      const response = await db.createUser({
        f_name,
        l_name,
        email,
        password,
      });
      if (response.ok) {
        return res.redirect('/');
      }
    } catch (err) {
      next(err);
    }
  },
];

const post_log = [
  validator.validateLogin,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('auth/log-in', {
        title: 'Sign In',
        links: links,
        error: errors.array(),
      });
    }
    next();
  },
  passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/auth/failed',
  }),
];

const failed = (req, res) => {
  res.render('auth/log-in', {
    title: 'failed',
    links: links,
    error: [{ msg: 'Incorrect password!' }],
  });
};
export { get_register, get_log, post_reg, post_log, failed };
