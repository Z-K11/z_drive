import links from '../data/links.js';
const register = (req, res) => {
  res.render('auth/register', { title: 'Sign-Up', links: links });
};

export { register };
