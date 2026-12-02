import Router from 'express';
import {
  getUser, login, logout, register, updateTokens,
} from '../controllers/auth';
import { validateLoginBody, validateRegisterBody } from '../validators/validateAuth';
import protectedRoute from '../middlewares/protectedRoute';

const router = Router();

router.post('/login', validateLoginBody, login);
router.post('/register', validateRegisterBody, register);
router.get('/token', updateTokens);
router.get('/logout', logout);
router.get('/user', protectedRoute, getUser);

export default router;
