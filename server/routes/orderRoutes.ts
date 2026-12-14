import { Router } from 'express';
import { ordersCreate, ordersIndex } from '../controllers/orderController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createOrderSchema } from '../validations/orderSchemas.js';

export const orderRoutes = Router();

orderRoutes.get('/orders', requireAuth, ordersIndex);
orderRoutes.post('/orders', requireAuth, validate(createOrderSchema), ordersCreate);
