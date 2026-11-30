import HttpError from '../HttpError';

class TooManyRequestsError extends HttpError {
  constructor(message = 'Слишком много запросов') {
    super(message, 429, 'TooManyRequestsError');
  }
}

export default TooManyRequestsError;
