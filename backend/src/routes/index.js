import { Router } from 'express';
import { compare, health } from '../controllers/compareController.js';

const router = Router();

router.get('/health', health);
router.post('/compare', compare);

export default router;
