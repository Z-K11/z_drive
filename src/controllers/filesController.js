import links from '../data/links.js';
import { validateFolder } from '../config/validator.js';
import * as query from '../scripts/filesOrm.js';
import { validationResult, matchedData } from 'express-validator';
import multer from 'multer';
import path from 'node:path';
const dest = path.join(import.meta.dirname, '../../uploads');
const destination = multer({ dest });

const getUpload = (req, res) => {
  res.render('files/upload', {
    title: 'Upload',
    links,
    folderId: req.params.folderId,
  });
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

const postUpload = [
  destination.single('upload'),
  async (req, res) => {
    const data = {
      name: req.file.originalname,
      size: req.file.size,
      mimeType: req.file.mimetype,
      url: req.file.path,
      folderId: Number(req.params.folderId),
      userId: req.user.id,
    };
    await query.saveFile(data);
    res.redirect(`/drive/${Number(req.params.folderId)}/view`);
  },
];

const download = async (req, res) => {
  const fileId = Number(req.params.fileId);
  const fileData = await query.getFile(fileId);
  res.download(fileData.url, fileData.name);
};

export { getUpload, postFolder, postUpload, download };
