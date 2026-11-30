import { celebrate, Joi } from 'celebrate';

const imageSchema = Joi.object({
  filename: Joi.string().required().messages({
    'string.base': 'Поле "filename" должно быть строкой',
    'string.empty': 'Поле "filename" не может быть пустым',
    'any.required': 'Поле "filename" обязательно',
  }),
  originalName: Joi.string().required().messages({
    'string.base': 'Поле "originalName" должно быть строкой',
    'string.empty': 'Поле "originalName" не может быть пустым',
    'any.required': 'Поле "originalName" обязательно',
  }),
});

const createProductSchema = Joi.object({
  title: Joi.string()
    .min(2)
    .max(30)
    .required()
    .messages({
      'string.base': 'Поле "title" должно быть строкой',
      'string.empty': 'Поле "title" должно быть заполнено',
      'string.min': 'Минимальная длина поля "title" — 2',
      'string.max': 'Максимальная длина поля "title" — 30',
      'any.required': 'Поле "title" должно быть заполнено',
    }),

  image: imageSchema.required().messages({
    'any.required': 'Поле "image" должно быть заполнено',
  }),

  category: Joi.string().required().messages({
    'string.base': 'Поле "category" должно быть строкой',
    'string.empty': 'Поле "category" должно быть заполнено',
    'any.required': 'Поле "category" должно быть заполнено',
  }),

  description: Joi.string().allow('').optional().messages({
    'string.base': 'Поле "description" должно быть строкой',
  }),

  price: Joi.number().allow(null).optional().messages({
    'number.base': 'Поле "price" должно быть числом',
  }),
});

const validateProductBody = celebrate({ body: createProductSchema });

export default validateProductBody;
