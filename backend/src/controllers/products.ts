import { Request, Response } from 'express';
import ProductModel from '../models/product';

export const getAllProducts = (_req: Request, res: Response) => {
  ProductModel.find({})
    .then((products) => res.send({ items: products, total: products.length }))
    .catch((err) => res.status(500).send({ message: 'Произошла ошибка', error: err }));
};

export const createProduct = (req: Request, res: Response) => {
  const {
    title,
    image,
    category,
    description,
    price = null,
  } = req.body;

  ProductModel.create({
    title, image, category, description, price,
  })
    .then((product) => res.send({ data: product }))
    .catch((err) => res.status(500).send({ message: 'Произошла ошибка', error: err }));
};
