import HttpError from '../HttpError';

class InternalServerError extends HttpError {
  constructor(message = 'Внутренняя ошибка сервера') {
    super(message, 500, 'InternalServerError');
  }
}

export default InternalServerError;
