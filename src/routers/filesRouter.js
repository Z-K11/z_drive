import { Router } from 'express';
import * as files from '../controllers/filesController.js';
import { root } from '../controllers/indexController.js';

const filesRouter = Router();

filesRouter.get('/:folderId/upload', files.getUpload);

filesRouter.post('/:folderId/create', files.postFolder);

filesRouter.get('/:folderId/view', root);

filesRouter.post('/:folderId/submit', files.postUpload);

filesRouter.post('/:fileId/download', files.download);

filesRouter.post('/:folderId/delete', files.deleteFolder);

filesRouter.post('/:fileId/delete_f', files.deleteFile);

filesRouter.get('/:fileId/update', files.getUpdate);

filesRouter.post('/:fileId/update', files.nameUpdate);

filesRouter.post('/:fileId/details', files.details);

export default filesRouter;
