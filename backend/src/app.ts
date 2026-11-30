import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import productRouter from './routes/products';
import orderRouter from './routes/orders';
import errorHandler from './middlewares/errorHandler';
import { errorLogger, requestLogger } from './middlewares/logger';

const PORT = process.env.PORT || 3000;
const DB_ADDRESS = process.env.DB_ADDRESS || 'mongodb://127.0.0.1:27017/weblarek';
const app = express();

mongoose.connect(DB_ADDRESS);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use(requestLogger);
app.use('/product', productRouter);
app.use('/order', orderRouter);
app.use(errorLogger);
app.use(errorHandler);

app.listen(PORT);
