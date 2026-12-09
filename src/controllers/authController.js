import links from '../data/links.js';
const get_register = (req, res) => {
  res.render('auth/register', { title: 'Sign-Up', links: links });
};

const get_log = (req, res) => {
  res.render('auth/log-in', { title: 'Sign In', links: links });
};

export { get_register, get_log };
