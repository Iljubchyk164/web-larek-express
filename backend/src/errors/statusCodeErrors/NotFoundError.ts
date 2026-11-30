import HttpError from '../HttpError';

class NotFoundError extends HttpError {
  constructor(message = 'Ресурс не найден') {
    super(message, 404, 'NotFoundError');
  }
}

export default NotFoundError;
