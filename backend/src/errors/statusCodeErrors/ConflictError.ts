import HttpError from '../HttpError';

class ConflictError extends HttpError {
  constructor(message = 'Конфликт данных') {
    super(message, 409, 'ConflictError');
  }
}

export default ConflictError;
