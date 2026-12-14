import links from '../data/links.js';
// import links for navbar

const root = (req, res) => {
  let allowUpload;
  req.isAuthenticated() ? (allowUpload = true) : (allowUpload = false);
  res.render('index/index', { title: 'F_Drive', links: links, allowUpload });
};

export { root };
