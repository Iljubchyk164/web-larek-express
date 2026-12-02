import { NextFunction, Request, Response } from 'express';
import { faker } from '@faker-js/faker';
import BadRequestError from '../errors/statusCodeErrors/BadRequestError';
import ProductModel from '../models/product';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      total,
      items,
    } = req.body;

    const products = await ProductModel.find({ _id: { $in: items } });

    if (products.length < items.length) {
      return next(new BadRequestError('Некоторые товары не найдены'));
    }

    const calculatedTotal = products.reduce((sum, product) => sum + product.price!, 0);

    if (calculatedTotal !== total) {
      return next(new BadRequestError('Сумма заказа не совпадает с суммой товаров'));
    }

    return res.status(201).send({ id: faker.string.uuid(), total });
  } catch (error) {
    return next(error);
  }
};

export default createOrder;
