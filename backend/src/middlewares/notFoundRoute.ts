import { NextFunction, Request, Response } from 'express';
import NotFoundError from '../errors/statusCodeErrors/NotFoundError';

const notFoundRoute = (_req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError());
};

export default notFoundRoute;
