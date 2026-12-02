import cron from 'node-cron';
import path from 'path';
import fs from 'fs/promises';
import productModel from '../models/product';

export default () => cron.schedule('* * * * *', async () => {
  const imagesDir = path.join(__dirname, '../../public/images');
  const uploadsDir = path.join(__dirname, '../../uploads');

  try {
    await fs.rm(uploadsDir, { recursive: true, force: true });
    await fs.mkdir(uploadsDir, { recursive: true });

    const products = await productModel.find({}, 'image.fileName').lean();
    const usedFilenames = new Set(
      products.map((p) => p.image?.fileName).filter(Boolean),
    );

    const files = await fs.readdir(imagesDir);

    const results = await Promise.allSettled(files.map(async (file) => {
      if (!file.startsWith('upload-')) return;
      const stats = await fs.stat(path.join(imagesDir, file));
      const ageMinuts = (Date.now() - stats.mtimeMs) / 1000 / 60;
      if (!usedFilenames.has(file) && ageMinuts > 10) {
        await fs.unlink(path.join(imagesDir, file));
        console.log(`Удалён осиротевший файл: ${file}`);
      }
    }));
    results.forEach((result) => {
      if (result.status === 'rejected') {
        console.error('Ошибка при обработке файла:', result.reason);
      }
    });
  } catch (err) {
    console.error('Ошибка при обработке файла:', err);
  }
});
