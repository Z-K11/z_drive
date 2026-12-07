import links from '../data/links.js';
// import links for navbar

const root = (req, res) => {
  res.render('index/index', { title: 'F_Drive', links: links });
};

export { root };
