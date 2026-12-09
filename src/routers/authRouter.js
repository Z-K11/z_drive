import { Router } from 'express';

const authRouter = Router();

//load controller

import * as auth from '../controllers/authController.js';

authRouter.get('/register', auth.register);

export default authRouter;
