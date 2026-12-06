import * as controller from '../controllers/indexController.js';
import { Router } from 'express';

const indexRouter = Router();

indexRouter.get('/', controller.root);

export default indexRouter;
