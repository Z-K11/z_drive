import links from '../data/links.js';
import { validateFolder } from '../config/validator.js';
import * as query from '../scripts/filesOrm.js';
import { validationResult, matchedData } from 'express-validator';

const getUpload = (req, res) => {
  res.render('files/upload', { title: 'Upload', links });
};

const postFolder = [
  validateFolder,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('errors/page', { links, errors: errors.array() });
    }
    const parentId = Number(req.params.folderId);
    const userId = req.user.id;
    const { folder } = matchedData(req);
    await query.createFolder({ parentId, userId, name: folder });
    return res.redirect(`/drive/${req.params.folderId}/view`);
  },
];

export { getUpload, postFolder };
