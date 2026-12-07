import express from 'express';
import { loadEnvFile } from 'node:process';
import path from 'node:path';
import indexRouter from './routers/indexRouter.js';
// load environment variables
loadEnvFile(path.join(import.meta.dirname, '../.env'));
// initialize express app
const app = express();

app.set('views', path.join(import.meta.dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(import.meta.dirname, 'public')));

app.use('/', indexRouter);

app.listen(process.env.PORT || 8080, (e) => {
  if (e) console.error(e);
  console.log(`Server running on port ${process.env.PORT || 8080}`);
});
