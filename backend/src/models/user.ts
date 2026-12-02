import mongoose from 'mongoose';

interface IToken {
  token: string;
}

interface IUser {
  name: string;
  email: string;
  password: string;
  tokens: IToken[];
}

const tokenSchema = new mongoose.Schema<IToken>(
  {
    token: {
      type: String,
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema<IUser>({
  name: {
    type: String,
    minlength: [2, 'Минимальная длина поля "name" — 2'],
    maxlength: [30, 'Максимальная длина поля "name" — 30'],
    default: 'Ё-мое',
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Обязательное поле "password"'],
    minlength: [6, 'Минимальная длина поля "password" — 6'],
    select: false,
  },
  tokens: {
    type: [tokenSchema],
    default: [],
    select: false,
  },
});

export default mongoose.model<IUser>('user', userSchema);
