import HttpError from '../HttpError';

class BadGatewayError extends HttpError {
  constructor(message = 'Некорректный ответ вышестоящего сервера') {
    super(message, 502, 'BadGatewayError');
  }
}

export default BadGatewayError;
