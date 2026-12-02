import multer from 'multer';
import path from 'path';
import BadRequestError from '../errors/statusCodeErrors/BadRequestError';

export enum ImageMimeType {
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  WEBP = 'image/webp',
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `upload-${crypto.randomUUID()}${ext}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  defParamCharset: 'utf8',
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!Object.values(ImageMimeType).includes(file.mimetype as ImageMimeType)) {
      return cb(new BadRequestError('Можно загружать только изображения'));
    }
    return cb(null, true);
  },
});

export default upload.single('file');
