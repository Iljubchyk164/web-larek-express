import HttpError from '../HttpError';

class UnprocessableEntityError extends HttpError {
  constructor(message = 'Данные не могут быть обработаны') {
    super(message, 422, 'UnprocessableEntityError');
  }
}

export default UnprocessableEntityError;
