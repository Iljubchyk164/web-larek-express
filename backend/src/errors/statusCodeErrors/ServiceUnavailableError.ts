import HttpError from '../HttpError';

class ServiceUnavailableError extends HttpError {
  constructor(message = 'Сервис временно недоступен') {
    super(message, 503);
  }
}

export default ServiceUnavailableError;
