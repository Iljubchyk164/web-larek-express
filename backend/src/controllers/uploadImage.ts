import { NextFunction, Request, Response } from 'express';
import BadRequestError from '../errors/statusCodeErrors/BadRequestError';

const uploadImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { file } = req;

    if (!file) {
      return next(new BadRequestError('Файл не загружен'));
    }

    return res.status(200).send({
      fileName: `/images/${file.filename}`,
      originalName: file.originalname,
    });
  } catch (err) {
    return next(err);
  }
};

export default uploadImage;
