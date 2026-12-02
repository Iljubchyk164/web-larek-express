import { celebrate, Joi } from 'celebrate';

const createOrderSchema = Joi.object({
  payment: Joi.string().valid('card', 'online').required().messages({
    'any.only': 'Способ оплаты должен быть "card" или "online"',
    'any.required': 'Не передан способ оплаты',
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Некорректный email',
    'any.required': 'Не передан email',
  }),
  phone: Joi.string().required().messages({
    'any.required': 'Не передан телефон',
  }),
  address: Joi.string().required().messages({
    'any.required': 'Не передан адрес доставки',
  }),
  total: Joi.number().required().messages({
    'number.base': 'Сумма заказа должна быть числом',
    'any.required': 'Не передана сумма заказа',
  }),
  items: Joi.array()
    .items(
      Joi.string().hex().length(24), // Проверка, что это 24-символьная hex-строка (формат ObjectId)
    )
    .min(1)
    .required()
    .messages({
      'array.min': 'Список товаров не может быть пустым',
      'any.required': 'Не передан список товаров',
      'string.hex': 'Идентификатор товара должен быть в формате ObjectId',
      'string.length': 'Идентификатор товара должен содержать 24 символа',
    }),
});

const validateOrderBody = celebrate({ body: createOrderSchema });

export default validateOrderBody;
