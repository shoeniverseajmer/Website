import { Router } from 'express';
import { settingsShow } from '../controllers/adminController.js';

export const settingsRoutes = Router();

settingsRoutes.get('/settings', settingsShow);
