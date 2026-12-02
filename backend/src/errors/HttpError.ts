import { Error as MongooseError } from 'mongoose';

class HttpError extends MongooseError {
  public statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export default HttpError;
