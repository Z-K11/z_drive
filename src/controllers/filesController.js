import links from '../data/links.js';
import { validateFolder } from '../config/validator.js';
import * as query from '../scripts/filesOrm.js';
import { validationResult, matchedData } from 'express-validator';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs/promises';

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

const deleteFolder = async (req, res) => {
  const rootFolder = Number(req.params.folderId);
  try {
    const children = await query.getAllChildrenIds(rootFolder, req.user.id);
    const files = await query.findChildUrls(children, req.user.id);
    const deleted = await query.deleteFolders(rootFolder, req.user.id);

    await Promise.all(
      files.map((f) =>
        fs.unlink(f.url).catch((err) => {
          if (err.code !== 'ENOENT') throw err;
        })
      )
    );
    return res.redirect(`/drive/${deleted.parentId}/view`);
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).send('Folder Not Found');
    }
  }
};

const deleteFile = async (req, res) => {
  const fileId = Number(req.params.fileId);
  const deleted = await query.deleteFile(fileId);
  res.redirect(`/drive/${deleted.folderId}/view`);
};

const getUpdate = (req, res) => {
  res.render('update/update', {
    title: 'Rename',
    links,
    fileId: req.params.fileId,
  });
};

const nameUpdate = [
  validateFolder,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('errors/page', { links, errors: errors.array() });
    }
    const folderId = Number(req.params.fileId);
    const { folder } = matchedData(req);
    const update = await query.updateFolder({
      folderId,
      userId: req.user.id,
      name: folder,
    });
    return res.redirect(`/drive/${update.parentId}/view`);
  },
];

const details = async (req, res) => {
  const id = Number(req.params.fileId);
  const details = await query.getDetails({ id, userId: req.user.id });
  res.render('details/details', { title: 'Details', links, details });
};

export {
  getUpload,
  postFolder,
  postUpload,
  download,
  deleteFolder,
  deleteFile,
  getUpdate,
  nameUpdate,
  details,
};
