import { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import ms from 'ms';
import type { StringValue } from 'ms';
import jwt, { SignOptions } from 'jsonwebtoken';
import { HydratedDocument } from 'mongoose';
import * as crypto from 'node:crypto';
import userModel from '../models/user';
import BadRequestError from '../errors/statusCodeErrors/BadRequestError';
import UnauthorizedError from '../errors/statusCodeErrors/UnauthorizedError';
import InternalServerError from '../errors/statusCodeErrors/InternalServerError';

type UserDocument = HydratedDocument<InstanceType<typeof userModel>>

async function tokens(user: UserDocument, res: Response) {
  const accessToken = jwt.sign({ _id: user._id }, 'some-secret-access-key', { expiresIn: (process.env.AUTH_ACCESS_TOKEN_EXPIRY || '1m') as SignOptions['expiresIn'] });
  const refreshToken = jwt.sign({ _id: user._id }, 'some-secret-refresh-key', { expiresIn: (process.env.AUTH_REFRESH_TOKEN_EXPIRY || '7d') as SignOptions['expiresIn'] });

  const hashedRefreshToken = crypto.createHash('sha256').update(refreshToken).digest('hex');

  await userModel.findByIdAndUpdate(user._id, {
    $push: { tokens: { token: hashedRefreshToken } },
  });

  res.cookie('REFRESH-TOKEN', refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: ms((process.env.AUTH_REFRESH_TOKEN_EXPIRY || '7d') as StringValue),
    path: '/',
  });

  return res.status(200).send({
    user: {
      email: user.email,
      name: user.name,
    },
    success: true,
    accessToken,
  });
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select('+password').select('+tokens');

    if (!user) {
      return next(new BadRequestError('Неправильная почта или пароль'));
    }

    const checkPassword = await bcrypt.compare(password, user.password);

    if (!checkPassword) {
      return next(new BadRequestError('Неправильная почта или пароль'));
    }

    return await tokens(user, res);
  } catch (error) {
    if (error instanceof Error) {
      return next(new UnauthorizedError(error.message));
    }
    return next(new UnauthorizedError());
  }
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      name, email, password: hashedPassword,
    });

    return await tokens(user, res);
  } catch (error) {
    if (error instanceof Error) {
      return next(new UnauthorizedError(error.message));
    }
    return next(new UnauthorizedError());
  }
};

export const updateTokens = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const refreshToken = req.cookies['REFRESH-TOKEN'];
    if (!refreshToken) {
      return next(new UnauthorizedError('refresh token отсутствует'));
    }

    const hashedRefreshToken = crypto.createHash('sha256').update(refreshToken).digest('hex');

    const user = await userModel.findOne({ 'tokens.token': hashedRefreshToken }).select('+tokens');

    if (!user) {
      return next(new UnauthorizedError('Недействительный refresh token'));
    }

    return tokens(user, res);
  } catch (error) {
    if (error instanceof Error) {
      return next(new UnauthorizedError(error.message));
    }
    return next(new UnauthorizedError());
  }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const refreshToken = req.cookies['REFRESH-TOKEN'];
    if (refreshToken) {
      const hashedRefreshToken = crypto.createHash('sha256').update(refreshToken).digest('hex');
      await userModel.updateOne(
        { 'tokens.token': hashedRefreshToken },
        { $pull: { tokens: { token: hashedRefreshToken } } },
      );
    }

    res.clearCookie('REFRESH-TOKEN');
    return res.status(200).send({ success: true });
  } catch (error) {
    if (error instanceof Error) {
      return next(new InternalServerError(error.message));
    }
    return next(new UnauthorizedError());
  }
};

export const getUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const accessToken = req.headers.authorization;

    if (!accessToken || !accessToken.startsWith('Bearer ')) {
      return next(new UnauthorizedError('access token отсутствует или неверный формат'));
    }

    const decodedAccessToken = jwt.verify(accessToken.slice(7), 'some-secret-access-key') as {_id: string};

    const user = await userModel.findById(decodedAccessToken._id);

    if (!user) {
      return next(new UnauthorizedError('Недействительный access token'));
    }

    return res.status(200).send({
      user: {
        email: user.email,
        name: user.name,
      },
      success: true,
    });
  } catch (error) {
    if (error instanceof Error) {
      return next(new UnauthorizedError(error.message));
    }
    return next(new UnauthorizedError());
  }
};
