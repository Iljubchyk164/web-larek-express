import Router from 'express';
import validateOrderBody from '../validators/validateOrderBody';
import createOrder from '../controllers/orders';

const router = Router();

router.post('/', validateOrderBody, createOrder);

export default router;
