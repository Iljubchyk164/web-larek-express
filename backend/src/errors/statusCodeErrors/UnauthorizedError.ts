import HttpError from '../HttpError';

class UnauthorizedError extends HttpError {
  constructor(message = 'Требуется авторизация') {
    super(message, 401, 'UnauthorizedError');
  }
}

export default UnauthorizedError;
