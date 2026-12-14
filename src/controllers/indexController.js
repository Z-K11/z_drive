import links from '../data/links.js';
// import links for navbar
import * as query from '../scripts/filesOrm.js';

const root = async (req, res) => {
  let allowUpload;
  req.isAuthenticated() ? (allowUpload = true) : (allowUpload = false);

  if (req.user) {
    const where = { parentId: null, userId: req.user.id };
    const currentFolder = await query.getCurrent(where);
    console.log(currentFolder);
    return res.render('index/index', {
      title: 'F_Drive',
      links: links,
      allowUpload,
      currentFolder,
    });
  }
  return res.render('index/index', {
    title: 'F_Drive',
    links: links,
    allowUpload,
  });
};

export { root };
