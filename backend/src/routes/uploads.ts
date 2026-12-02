import Router from 'express';
import imageInput from '../middlewares/imageInput';
import uploadImage from '../controllers/uploadImage';
import protectedRoute from '../middlewares/protectedRoute';

const route = Router();

route.post('/', protectedRoute, imageInput, uploadImage);

export default route;
