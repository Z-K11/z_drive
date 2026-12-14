import { Router } from 'express';
import * as files from '../controllers/filesController.js';
import { root } from '../controllers/indexController.js';

const filesRouter = Router();

filesRouter.get('/upload', files.getUpload);

filesRouter.post('/:folderId/create', files.postFolder);

filesRouter.get('/:folderId/view', root);

export default filesRouter;
