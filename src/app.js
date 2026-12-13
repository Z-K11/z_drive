import express from 'express';
import { loadEnvFile } from 'node:process';
import path from 'node:path';
import prisma from './config/prisma.js';
import session from 'express-session';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';

// load routers
import indexRouter from './routers/indexRouter.js';
import authRouter from './routers/authRouter.js';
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

app.use('/', indexRouter);

app.use('/auth', authRouter);

app.listen(process.env.PORT || 8080, (e) => {
  if (e) console.error(e);
  console.log(`Server running on port ${process.env.PORT || 8080}`);
});
