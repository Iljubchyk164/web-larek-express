import { celebrate, Joi } from 'celebrate';

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.base': 'Поле "email" должно быть строкой',
    'string.empty': 'Поле "email" не может быть пустым',
    'string.email': 'Некорректный email',
    'any.required': 'Не передан email',
  }),
  password: Joi.string().min(6).required().messages({
    'string.base': 'Поле "password" должно быть строкой',
    'string.empty': 'Поле "password" не может быть пустым',
    'string.min': 'Минимальная длина пароля — 6 символов',
    'any.required': 'Не передан пароль',
  }),
});

export const validateLoginBody = celebrate({ body: loginSchema });

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(30).default('Ё-мое')
    .messages({
      'string.base': 'Поле "name" должно быть строкой',
      'string.min': 'Минимальная длина поля "name" — 2',
      'string.max': 'Максимальная длина поля "name" — 30',
    }),
  email: Joi.string().email().required().messages({
    'string.base': 'Поле "email" должно быть строкой',
    'string.empty': 'Поле "email" не может быть пустым',
    'string.email': 'Некорректный email',
    'any.required': 'Не передан email',
  }),
  password: Joi.string().min(6).required().messages({
    'string.base': 'Поле "password" должно быть строкой',
    'string.empty': 'Поле "password" не может быть пустым',
    'string.min': 'Минимальная длина пароля — 6 символов',
    'any.required': 'Не передан пароль',
  }),
});

export const validateRegisterBody = celebrate({ body: registerSchema });
