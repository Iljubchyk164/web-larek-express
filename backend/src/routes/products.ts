import { Router } from 'express';
import { createProduct, getAllProducts } from '../controllers/products';
import validateProductBody from '../validators/validateProductBody';

const router = Router();

router.get('/', getAllProducts);
router.post('/', validateProductBody, createProduct);

export default router;
