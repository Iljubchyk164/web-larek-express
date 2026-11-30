import {
  ErrorRequestHandler, NextFunction, Request, Response,
} from 'express';
import { isCelebrateError } from 'celebrate';
import HttpError from '../errors/HttpError';

const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isCelebrateError(error)) {
    return res.status(400).send({ message: 'Ошибка валидации параметров запроса' });
  }

  if (error instanceof HttpError) {
    return res.status(error.statusCode).send({ message: error.message });
  }
  return res.status(500).send({ message: 'Внутренняя ошибка сервера' });
};

export default errorHandler;
