import {
  ErrorRequestHandler, NextFunction, Request, Response,
} from 'express';
import { isCelebrateError } from 'celebrate';
import mongoose from 'mongoose';
import HttpError from '../errors/HttpError';

const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isCelebrateError(error)) {
    const errorBody = error.details.get('body');
    return res.status(400).send({ message: errorBody?.details?.[0]?.message || 'Ошибка валидации' });
  }

  if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
    return res.status(409).send({ message: 'Дупликация данных' });
  }

  if (error instanceof HttpError) {
    return res.status(error.statusCode).send({ message: error.message });
  }
  if (error instanceof Error) {
    return res.status(500).send({ message: error.message });
  }

  return res.status(500).send({ message: 'Внутренняя ошибка сервера' });
};

export default errorHandler;
