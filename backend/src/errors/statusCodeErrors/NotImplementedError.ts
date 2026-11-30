import HttpError from '../HttpError';

class NotImplementedError extends HttpError {
  constructor(message = 'Функционал не реализован') {
    super(message, 501, 'NotImplementedError');
  }
}

export default NotImplementedError;
