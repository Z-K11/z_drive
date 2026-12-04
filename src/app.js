import express from 'express';
import { loadEnvFile } from 'node:process';
import path from 'node:path';

loadEnvFile(path.join(import.meta.dirname, '../.env'));

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(process.env.PORT || 8080, (e) => {
  if (e) console.error(e);
  console.log(`Server running on port ${process.env.PORT || 8080}`);
});
