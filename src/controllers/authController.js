import links from '../data/links.js';
import * as validator from '../config/validator.js';
import { matchedData, validationResult } from 'express-validator';
const get_register = (req, res) => {
  res.render('auth/register', { title: 'Sign-Up', links: links });
};

const get_log = (req, res) => {
  res.render('auth/log-in', { title: 'Sign In', links: links });
};

const post_reg = [
  validator.validateRegistration,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('auth/register', {
        title: 'Sign-Up',
        links: links,
        error: errors.array(),
      });
    }
  },
];
export { get_register, get_log, post_reg };
