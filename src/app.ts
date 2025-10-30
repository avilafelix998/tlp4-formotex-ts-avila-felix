import express, { Application, Request, Response } from 'express';
import 'dotenv/config';
import apiRouter from './routes';
// import { errorHandler } from './middlewares/error.handler';

const app: Application = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
  res.send('API de Inventario FORMOTEX está funcionando!');
});

app.use('/api', apiRouter);

// app.use(errorHandler);

export default app;