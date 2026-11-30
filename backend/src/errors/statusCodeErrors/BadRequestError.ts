import HttpError from '../HttpError';

class BadRequestError extends HttpError {
  constructor(message = 'Некорректный запрос') {
    super(message, 400, 'BadRequestError');
  }
}

export default BadRequestError;
