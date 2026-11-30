import HttpError from '../HttpError';

class ForbiddenError extends HttpError {
  constructor(message = 'Доступ запрещён') {
    super(message, 403, 'ForbiddenError');
  }
}

export default ForbiddenError;
