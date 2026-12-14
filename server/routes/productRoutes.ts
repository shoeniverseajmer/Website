import { Router } from 'express';
import { categoriesIndex, productsIndex, productsShow } from '../controllers/productController.js';
import { validate } from '../middleware/validate.js';
import { slugParamSchema } from '../validations/commonSchemas.js';
import { productListQuerySchema } from '../validations/productSchemas.js';

export const productRoutes = Router();

productRoutes.get('/products', validate(productListQuerySchema, 'query'), productsIndex);
productRoutes.get('/products/:slug', validate(slugParamSchema, 'params'), productsShow);
productRoutes.get('/categories', categoriesIndex);
