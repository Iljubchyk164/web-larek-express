import HttpError from '../HttpError';

class GatewayTimeoutError extends HttpError {
  constructor(message = 'Вышестоящий сервер не ответил вовремя') {
    super(message, 504, 'GatewayTimeoutError');
  }
}

export default GatewayTimeoutError;
