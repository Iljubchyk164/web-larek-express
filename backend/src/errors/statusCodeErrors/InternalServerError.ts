import HttpError from '../HttpError';

class InternalServerError extends HttpError {
  constructor(message = 'Внутренняя ошибка сервера') {
    super(message, 500);
  }
}

export default InternalServerError;
