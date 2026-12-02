import jwt from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import UnauthorizedError from '../errors/statusCodeErrors/UnauthorizedError';

const protectedRoute = (req: Request, _res: Response, next: NextFunction) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Не авторизован'));
  }

  const token = authorization.replace('Bearer ', '');

  try {
    jwt.verify(token, 'some-secret-access-key');
  } catch (err) {
    return next(new UnauthorizedError('Не авторизован'));
  }

  return next();
};

export default protectedRoute;
