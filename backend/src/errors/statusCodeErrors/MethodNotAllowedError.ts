import HttpError from '../HttpError';

class MethodNotAllowedError extends HttpError {
  constructor(message = 'Метод не разрешён') {
    super(message, 405);
  }
}

export default MethodNotAllowedError;
