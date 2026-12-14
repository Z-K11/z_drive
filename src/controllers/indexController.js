import links from '../data/links.js';
// import links for navbar
import * as query from '../scripts/filesOrm.js';

const root = async (req, res) => {
  let allowUpload;
  req.isAuthenticated() ? (allowUpload = true) : (allowUpload = false);
  const where = req.params.folderId
    ? { id: Number(req.params.folderId), userId: req.user.id }
    : { parentId: null, userId: req.user.id };
  console.log(where);
  if (!req.user) {
    return res.render('index/index', {
      title: 'F_Drive',
      links: links,
      allowUpload,
    });
  }
  const currentFolder = await query.getCurrent(where);
  return res.render('index/index', {
    title: 'F_Drive',
    links: links,
    allowUpload,
    currentFolder,
  });
};

export { root };
