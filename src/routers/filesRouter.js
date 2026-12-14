import { Router } from 'express';
import * as files from '../controllers/filesController.js';

const filesRouter = Router();

filesRouter.get('/upload', files.getUpload);

filesRouter.post('/:folderId/create', files.postFolder);

export default filesRouter;
