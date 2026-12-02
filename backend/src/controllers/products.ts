import { NextFunction, Request, Response } from 'express';
import path from 'path';
import fs from 'fs/promises';
import ProductModel from '../models/product';
import NotFoundError from '../errors/statusCodeErrors/NotFoundError';
import InternalServerError from '../errors/statusCodeErrors/InternalServerError';

export const getAllProducts = (_req: Request, res: Response, next: NextFunction) => {
  ProductModel.find({})
    .then((products) => res.send({ items: products, total: products.length }))
    .catch((err) => next(new InternalServerError(err.message)));
};

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      title,
      image,
      category,
      description,
      price = null,
    } = req.body;

    const fileName = path.basename(image.fileName);

    const uploadDir = path.join(__dirname, '../../uploads', fileName);
    const imagesDir = path.join(__dirname, '../../public/images', fileName);
    await fs.access(uploadDir);
    await fs.copyFile(uploadDir, imagesDir);

    const product = await ProductModel.create({
      title, image, category, description, price,
    });

    res.status(201).send(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const {
      title,
      image,
      category,
      description,
      price,
    } = req.body;

    const existing = await ProductModel.findById(id);
    if (!existing) {
      return next(new NotFoundError('Товар не найден'));
    }

    let imageData: {
      fileName: string,
      originalName: string,
    } | undefined;

    if (image) {
      const fileName = path.basename(image.fileName);

      const uploadDir = path.join(__dirname, '../../uploads', fileName);
      const imagesDir = path.join(__dirname, '../../public/images', fileName);

      await fs.access(uploadDir);
      await fs.copyFile(uploadDir, imagesDir);

      imageData = {
        fileName,
        originalName: image.originalName,
      };
    }

    const updatedProduct = await ProductModel.findByIdAndUpdate(
      id,
      {
        $set: {
          ...(title !== undefined && { title }),
          ...(category !== undefined && { category }),
          ...(description !== undefined && { description }),
          ...(price !== undefined && { price }),
          ...(imageData && { image: imageData }),
        },
      },
      { new: true, runValidators: true },
    );

    return res.status(200).send(updatedProduct);
  } catch (error) {
    return next(next(new InternalServerError()));
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const product = await ProductModel.findByIdAndDelete(id);

    if (!product) {
      return next(new NotFoundError('Товар не найден'));
    }

    return res.status(200).send(product);
  } catch (error) {
    return next(next(new InternalServerError()));
  }
};
