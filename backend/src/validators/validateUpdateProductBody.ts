import { celebrate, Joi } from 'celebrate';

const imageSchema = Joi.object({
  fileName: Joi.string().required().messages({
    'string.base': 'Поле "fileName" должно быть строкой',
    'string.empty': 'Поле "fileName" не может быть пустым',
    'any.required': 'Поле "fileName" обязательно',
  }),
  originalName: Joi.string().required().messages({
    'string.base': 'Поле "originalName" должно быть строкой',
    'string.empty': 'Поле "originalName" не может быть пустым',
    'any.required': 'Поле "originalName" обязательно',
  }),
});

const updateProductSchema = Joi.object({
  title: Joi.string().min(2).max(30).optional()
    .messages({
      'string.base': 'Поле "title" должно быть строкой',
      'string.empty': 'Поле "title" не может быть пустым',
      'string.min': 'Минимальная длина поля "title" — 2',
      'string.max': 'Максимальная длина поля "title" — 30',
    }),

  image: imageSchema.optional().messages({
    'object.base': 'Поле "image" должно быть объектом',
  }),

  category: Joi.string().optional().messages({
    'string.base': 'Поле "category" должно быть строкой',
    'string.empty': 'Поле "category" не может быть пустым',
  }),

  description: Joi.string().allow('').optional().messages({
    'string.base': 'Поле "description" должно быть строкой',
  }),

  price: Joi.number().allow(null).optional().messages({
    'number.base': 'Поле "price" должно быть числом',
  }),
});

const validateUpdateProductBody = celebrate({ body: updateProductSchema });

export default validateUpdateProductBody;
