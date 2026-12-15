import express from 'express';
import { loadEnvFile } from 'node:process';
import path from 'node:path';
import { prisma } from './config/prisma.js';
import session from 'express-session';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
import passport from './config/passport.js';

// load routers
import indexRouter from './routers/indexRouter.js';
import authRouter from './routers/authRouter.js';
import filesRouter from './routers/filesRouter.js';
// load environment variables
loadEnvFile(path.join(import.meta.dirname, '../.env'));
// initialize express app
const app = express();

// set up rendering engine
app.set('views', path.join(import.meta.dirname, 'views'));
app.set('view engine', 'ejs');

// set up static files
app.use(express.static(path.join(import.meta.dirname, 'public')));

// parse user data to json
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// set up prisma session store
app.use(
  session({
    cookie: {
      maxAge: 3 * 24 * 60 * 60 * 1000, //set cookie to expire after three days in ms
    },
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    store: new PrismaSessionStore(prisma, {
      checkPeriod: 2 * 60 * 1000,
      dbRecordIdFunction: undefined,
      dbRecordIdIsSessionId: true,
    }),
  })
);

// initialize passport
app.use(passport.initialize());
app.use(passport.session());

const checkAuth = (req, res, next) => {
  if (!req.isAuthenticated()) return res.redirect('/auth/login');
  next();
};

app.use('/', indexRouter);

app.use('/auth', authRouter);

app.use(checkAuth);

app.use('/drive', filesRouter);

app.listen(process.env.PORT || 8080, (e) => {
  if (e) console.error(e);
  console.log(`Server running on port ${process.env.PORT || 8080}`);
});
