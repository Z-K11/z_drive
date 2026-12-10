import { Router } from 'express';

const authRouter = Router();

//load controller

import * as auth from '../controllers/authController.js';

//Render registration form
authRouter.get('/register', auth.get_register);

//Render log in form
authRouter.get('/logIn', auth.get_log);

//register new user
authRouter.post('/register', auth.post_reg);
export default authRouter;
