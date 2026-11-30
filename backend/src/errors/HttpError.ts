import { Error as MongooseError } from 'mongoose';

class HttpError extends MongooseError {
  public statusCode: number;

  constructor(message: string, statusCode: number, name: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = name;
  }
}

export default HttpError;
